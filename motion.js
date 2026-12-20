/* Yuki Motion | use YukiMotion.mount(root).destroy() to tear down. */
(function () {
  'use strict';
  function mount(root = document.body) {
    const system = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = matchMedia('(hover:hover) and (pointer:fine)');
    const controller = new AbortController();
    const {signal} = controller;
    const on = (node,event,fn) => node.addEventListener(event,fn,{signal,passive:true});
    const all = selector => Array.from(root.querySelectorAll(selector));
    const toggles = all('[data-motion-toggle]');
    let paused = false;
    try { paused = localStorage.getItem('yuki-motion-v1') === 'paused'; } catch {}
    const active = () => !paused && !system.matches;
    const animations = new Set();
    function tween(el,frames,options) {
      if (!active() || !el.animate) return;
      const animation = el.animate(frames,options);
      animations.add(animation);
      animation.onfinish = animation.oncancel = () => animations.delete(animation);
      return animation;
    }
    function setState() {
      root.toggleAttribute('data-paused',!active());
      toggles.forEach(t => {
        const label = system.matches ? 'Motion off in system settings' : paused ? 'Resume motion' : 'Pause motion';
        t.disabled = system.matches;
        t.setAttribute('aria-label',label);
        t.title = label;
      });
      if (!active()) animations.forEach(anim => anim.cancel());
    }
    setState();
    let lastLamp, point, pointerFrame;
    function highlight(el) {
      const item = el.closest('[data-lamp]');
      if (!item || item === lastLamp) return;
      const previous = lastLamp?.parentElement === item.parentElement ? lastLamp : null;
      const dx = previous ? previous.getBoundingClientRect().left - item.getBoundingClientRect().left + (previous.offsetWidth-item.offsetWidth)/2 : 0;
      item.style.setProperty('--from-x',dx+'px');
      lastLamp = item;
    }
    on(root,'focusin',e => {if (active()) highlight(e.target);});
    on(root,'pointermove',event => {
      if (!active() || !pointer.matches || event.pointerType === 'touch') return;
      point = event;
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        if (!point.target.isConnected) return;
        highlight(point.target);
        const el = point.target.closest('[data-glow]');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = point.clientX-rect.left, y = point.clientY-rect.top;
        el.style.setProperty('--glow-x',x+'px');
        el.style.setProperty('--glow-y',y+'px');
        el.style.setProperty('--tilt-x', (0.5-y/rect.height)*8+'deg');
        el.style.setProperty('--tilt-y', (x/rect.width-0.5)*10+'deg');
      });
    });
    // Progressive enhancement. Items stay readable without scripting or observers.
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      let count=0;
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        tween(target,[{opacity:0,translate:'0 21px'},{opacity:1,translate:'0 0'}],
          {duration:620,delay:Math.min(count++,3)*55,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
      }
    },{rootMargin:'0px 0px -2% 0px'}) : null;
    all('[data-reveal]').forEach(node => observer?.observe(node));
    const snow = all('canvas[data-snow]').map(canvas => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      let w=0,h=0,flakes=[],previous=0,frame=0,inView=true,wind=0,aim=0;
      function resize() {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        const dpr = Math.min(1.5,window.devicePixelRatio || 1);
        canvas.width = Math.ceil(w*dpr);
        canvas.height = Math.ceil(h*dpr);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        flakes = Array.from({length: Math.min(155,Math.ceil(w*h/9100))}, () => ({
          x: Math.random()*w,y: Math.random()*h,z:.15+Math.random()**2,
          phase: Math.random()*6.28
        }));
      }
      function draw(now) {
        frame=0;
        if (!active() || !inView || document.hidden) return;
        frame = requestAnimationFrame(draw);
        if (now-previous < 31) return;
        const dt = Math.min(.07,(now-previous)/1000);
        previous=now;
        wind += (aim-wind)*dt*2.1;
        ctx.clearRect(0,0,w,h);
        ctx.fillStyle = '#d3f4ff';
        for (const p of flakes) {
          p.phase += dt*(.5+p.z);
          p.x += dt*(Math.sin(p.phase)*9+12+wind)*p.z;
          p.y += dt*(10+27*p.z);
          if (p.x>w+3) p.x=-3;
          if (p.x < -3) p.x=w+3;
          if (p.y>h+3) p.y=-3;
          ctx.globalAlpha=(.29+.42*p.z)*(.8+.2*Math.sin(p.phase));
          ctx.beginPath();
          ctx.arc(p.x,p.y,.4+p.z*1.32,0,Math.PI*2);
          ctx.fill();
        }
      }
      function sync() {
        cancelAnimationFrame(frame);
        if (active() && !document.hidden && inView) frame=requestAnimationFrame(draw);
        if (!active()) ctx.clearRect(0,0,w,h);
      }
      const visibility = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => {
        inView=e.isIntersecting;
        sync();
      }) : null;
      visibility?.observe(canvas);
      resize();
      sync();
      const sizes = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
      if (sizes) sizes.observe(canvas); else on(window,'resize',resize);
      on(document,'visibilitychange',sync);
      on(window,'pointermove',e => {if (inView && active() && pointer.matches) aim=(e.clientX/innerWidth-.5)*75;});
      return {sync,dispose(){
        cancelAnimationFrame(frame);
        visibility?.disconnect();
        sizes?.disconnect();
        ctx.clearRect(0,0,w,h);
      }};
    }).filter(Boolean);
    function update() {
      setState();
      snow.forEach(s => s.sync());
    }
    on(system,'change',update);
    toggles.forEach(t => on(t,'click',() => {
      paused=!paused;
      try {localStorage.setItem('yuki-motion-v1',paused?'paused':'playing');} catch {}
      update();
    }));
    return {active,tween,destroy(){
      controller.abort();
      cancelAnimationFrame(pointerFrame);
      observer?.disconnect();
      animations.forEach(a=>a.cancel());
      snow.forEach(s=>s.dispose());
      root.removeAttribute('data-paused');
    }};
  }
  if (typeof window !== 'undefined') window.YukiMotion = {mount};
})();

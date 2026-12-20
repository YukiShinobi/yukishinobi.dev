/* Yuki Motion | use YukiMotion.mount(root).destroy() to tear down. */
(function () {
  'use strict';
  function mount(root = document.body) {
    const system = matchMedia('(prefers-reduced-motion: reduce)');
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
    function update() {
      setState();

    }
    on(system,'change',update);
    toggles.forEach(t => on(t,'click',() => {
      paused=!paused;
      try {localStorage.setItem('yuki-motion-v1',paused?'paused':'playing');} catch {}
      update();
    }));
    return {active,tween,destroy(){
      controller.abort();

      observer?.disconnect();
      animations.forEach(a=>a.cancel());

      root.removeAttribute('data-paused');
    }};
  }
  if (typeof window !== 'undefined') window.YukiMotion = {mount};
})();

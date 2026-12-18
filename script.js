(() => {
  // Delegate to the document so newly mounted views also respond.
  function trackSurface() {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const links = '.nav nav a';
    const cards = '.grid article';
    let frame = 0;
    let previous = null;
  
    function lightItem(item) {
      if (previous === item) return;
      const from = previous?.parentElement === item.parentElement ? previous : null;
      const axis = 'left';
      const offset = from ? from.getBoundingClientRect()[axis] - item.getBoundingClientRect()[axis] : 0;
      item.style.setProperty('--lamp-offset', offset + 'px');
      previous = item;
    }
  
    function focus(event) {
      if (!motion.matches || !(event.target instanceof Element)) return;
      const link = event.target.closest(links);
      if (link instanceof HTMLElement) lightItem(link);
    }
  
    function move(event) {
      if (!motion.matches || !fine.matches || event.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!(event.target instanceof Element) || !event.target.isConnected) return;
        const link = event.target.closest(links);
        if (link instanceof HTMLElement) lightItem(link);
        const panel = event.target.closest(cards);
        if (!(panel instanceof HTMLElement)) return;
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty('--shine-x', Math.round(event.clientX - rect.left) + 'px');
        panel.style.setProperty('--shine-y', Math.round(event.clientY - rect.top) + 'px');
      });
    }
  
    document.addEventListener('focusin', focus);
    document.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('pointermove', move);
    };
  }
  trackSurface();
})();

if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
      entry.target.animate(
        [{opacity: .2, translate: '0 16px'}, {opacity: 1, translate: '0 0'}],
        {duration: 440, delay: 65 * order++, easing: 'cubic-bezier(.18,.8,.25,1)', fill: 'backwards'}
      );
    }
  }, {threshold: .12});
  document.querySelectorAll('.grid article, .principles p').forEach(item => observer.observe(item));
}

// Project a Fibonacci sphere into the two strokes of the brand mark.
// Stop drawing after the intro and whenever the canvas is off screen.
(() => {
  const canvas = document.querySelector('.signature');
  const ctx = canvas.getContext('2d');
  if (!ctx || !('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const points = Array.from({length:420}, (_, i) => {
    const y = (i + .5) / 210 - 1;
    const r = Math.sqrt(1 - y*y);
    const angle = i * 2.399963;
    return {
      x:r * Math.cos(angle), y, z:r * Math.sin(angle),
      endX:(i % 2 ? .27 : -.27) - y * .34 + .07 * Math.cos(angle),
      endY:y * .76
    };
  });
  let visible = false, frame = 0, start = 0, finished = false;
  function draw(time) {
    frame = 0;
    if (!visible || document.hidden) return;
    start ||= time;
    const t = motion.matches ? Math.min((time - start) / 3300, 1) : 1;
    const s = Math.max(0, (t - .38) / .62);
    const mix = s * s * (3 - 2*s);
    const angle = t * 4.5;
    ctx.clearRect(0,0,480,480);
    for (const p of points) {
      const x = p.x * Math.cos(angle) + p.z * Math.sin(angle);
      const z = p.z * Math.cos(angle) - p.x * Math.sin(angle);
      const px = x + (p.endX - x) * mix;
      const py = p.y + (p.endY - p.y) * mix;
      ctx.fillStyle = z > .4 ? '#ffd6d8' : '#da4b60';
      ctx.globalAlpha = .58 + .37*z;
      ctx.beginPath();
      ctx.arc(240 + px*208, 240 + py*208, 2.9 + 1.7*z, 0, 2*Math.PI);
      ctx.fill();
    }
    finished = t === 1;
    if (!finished) frame = requestAnimationFrame(draw);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !finished) frame = requestAnimationFrame(draw);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  document.addEventListener('visibilitychange',refresh);
  motion.addEventListener('change',refresh);
  document.querySelector('.brand').addEventListener('pointerenter', () => {
    if (finished && motion.matches) {
      start = 0;
      finished = false;
      refresh();
    }
  });
})();

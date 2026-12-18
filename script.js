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

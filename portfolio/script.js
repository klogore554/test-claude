document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) reveal.forEach(el => el.classList.add('visible'));
  else {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    reveal.forEach(el => observer.observe(el));
  }
  if (!reduced && matchMedia('(pointer: fine)').matches) {
    const glow = document.querySelector('.cursor-glow');
    addEventListener('pointermove', event => { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; });
    const stage = document.querySelector('.hero-stage');
    stage?.addEventListener('pointermove', event => {
      const box = stage.getBoundingClientRect();
      stage.style.transform = `rotateY(${((event.clientX - box.left) / box.width - .5) * 5}deg) rotateX(${(.5 - (event.clientY - box.top) / box.height) * 4}deg)`;
    });
    stage?.addEventListener('pointerleave', () => { stage.style.transform = ''; });
  }
});

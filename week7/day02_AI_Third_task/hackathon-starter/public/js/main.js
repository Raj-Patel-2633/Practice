/* global $ */

$(() => {
  document.body.classList.add('app-loaded');

  // Subtle hover tilt for hero + feature cards (no dependency)
  const tiltCards = document.querySelectorAll('.feature-card, .hero-card');
  tiltCards.forEach((card) => {
    const maxTilt = 4;
    let raf = null;

    function reset() {
      card.style.transform = '';
      card.style.willChange = '';
    }

    function onMove(e) {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * (maxTilt * 2);
      const rotX = (0.5 - py) * (maxTilt * 2);

      if (raf) cancelAnimationFrame(raf);
      card.style.willChange = 'transform';
      raf = requestAnimationFrame(() => {
        card.style.transform = `translateY(-2px) perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
    }

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', reset);
  });
});

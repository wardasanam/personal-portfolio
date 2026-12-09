(() => {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const reveal = document.querySelectorAll('.section-label, .intro-layout, .values-row > div, .project-slide, .journey-list article, .education-item, .toolbox-layout, .contact-scene');
  reveal.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add('visible'));

  const scene = document.querySelector('.hero-scene');
  const laptop = document.querySelector('.laptop');
  if (scene && laptop && window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scene.addEventListener('pointermove', event => {
      const x = (event.clientX / window.innerWidth - .5) * 7;
      const y = (event.clientY / window.innerHeight - .5) * -5;
      laptop.style.transform = `rotate(-10deg) rotateY(${-12 + x}deg) translate3d(${x}px,${y}px,0)`;
    });
    scene.addEventListener('pointerleave', () => {
      laptop.style.transform = 'rotate(-10deg) rotateY(-12deg)';
    });
  }

  const nav = document.querySelector('.nav-pill');
  if (nav) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.querySelectorAll('a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  }));
})();
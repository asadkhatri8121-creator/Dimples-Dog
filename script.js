(() => {
  const intro = document.getElementById('intro');
  const shell = document.getElementById('siteShell');
  const skip = document.getElementById('skipIntro');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const header = document.querySelector('.header');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealSite() {
    if (!intro || intro.classList.contains('done')) return;
    intro.classList.add('done');
    shell.classList.add('visible');
    shell.removeAttribute('aria-hidden');
    document.body.classList.remove('locked');
  }

  document.body.classList.add('locked');
  window.setTimeout(revealSite, reduceMotion ? 250 : 3300);
  skip?.addEventListener('click', revealSite);

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    nav.classList.toggle('open', !isOpen);
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Open menu');
    });
  });

  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();

  const revealTargets = document.querySelectorAll(
    '.section-index, .approach-grid, .approach-image-wrap, .services-top, .service-row, .quote-band, .about-layout, .gallery-heading, .gallery-item, .gallery-instagram, .booking-inner'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('in-view'));
  }
})();
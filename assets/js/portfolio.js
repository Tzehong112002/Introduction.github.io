/* Progressive enhancement: all content remains accessible without JavaScript. */
(() => {
  document.documentElement.classList.add('js');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  function closeMenu() {
    if (!menu || !nav) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  }
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu();
      else {
        nav.classList.add('open');
        menu.setAttribute('aria-expanded', 'true');
        menu.setAttribute('aria-label', 'Close navigation');
      }
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const projects = Array.from(document.querySelectorAll('[data-project]'));
  const count = document.querySelector('#project-count');
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    buttons.forEach(candidate => {
      const selected = candidate === button;
      candidate.classList.toggle('selected', selected);
      candidate.setAttribute('aria-pressed', String(selected));
    });
    let visible = 0;
    projects.forEach(project => {
      const matches = filter === 'all' || project.dataset.project === filter;
      project.hidden = !matches;
      if (matches) visible++;
    });
    if (count) count.textContent = visible + (visible === 1 ? ' project' : ' projects');
  }));
  const certTrack = document.querySelector('#certificate-track');
  const certPrev = document.querySelector('[data-cert-prev]');
  const certNext = document.querySelector('[data-cert-next]');
  if (certTrack && certPrev && certNext) {
    const updateCertControls = () => {
      const limit = Math.max(0, certTrack.scrollWidth - certTrack.clientWidth);
      certPrev.disabled = certTrack.scrollLeft <= 3;
      certNext.disabled = certTrack.scrollLeft >= limit - 3;
    };
    const moveCertificate = direction => {
      const card = certTrack.querySelector('.certificate-card');
      const gap = parseFloat(getComputedStyle(certTrack).columnGap) || 0;
      const step = card ? card.getBoundingClientRect().width + gap : certTrack.clientWidth;
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      certTrack.scrollBy({ left: direction * step, behavior: behavior === 'instant' ? 'auto' : behavior });
    };
    certPrev.addEventListener('click', () => moveCertificate(-1));
    certNext.addEventListener('click', () => moveCertificate(1));
    certTrack.addEventListener('scroll', updateCertControls, { passive: true });
    window.addEventListener('resize', updateCertControls);
    updateCertControls();
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

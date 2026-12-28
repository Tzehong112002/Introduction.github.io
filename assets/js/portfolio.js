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
  const certCount = document.querySelector('#certificate-count');
  if (certTrack && certPrev && certNext) {
    const cards = Array.from(certTrack.querySelectorAll('.certificate-card'));
    const getMetrics = () => {
      const style = getComputedStyle(certTrack);
      const visible = Math.min(cards.length, Number(style.getPropertyValue('--certificate-visible').trim()) || 3);
      const gap = parseFloat(style.columnGap) || 0;
      const step = cards[0] ? cards[0].getBoundingClientRect().width + gap : certTrack.clientWidth;
      const maxIndex = Math.max(0, cards.length - visible);
      const position = Math.max(0, Math.min(maxIndex, Math.round(certTrack.scrollLeft / (step || 1))));
      return { visible, step, maxIndex, position };
    };
    const updateCertControls = () => {
      const { visible, maxIndex, position } = getMetrics();
      certPrev.disabled = position === 0;
      certNext.disabled = position === maxIndex;
      if (certCount) {
        const label = (visible === 1 ? String(position + 1) : (position + 1) + '–' + Math.min(position + visible, cards.length)) + ' of ' + cards.length;
        if (certCount.textContent !== label) certCount.textContent = label;
      }
    };
    const moveCertificate = direction => {
      const { step, position, maxIndex } = getMetrics();
      const index = Math.max(0, Math.min(maxIndex, position + direction));
      const maxScroll = certTrack.scrollWidth - certTrack.clientWidth;
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      certTrack.scrollTo({ left: Math.min(maxScroll, index * step), behavior });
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

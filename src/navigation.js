const menuToggle = document.querySelector('#menu-toggle');
const mobileNavigation = document.querySelector('#mobile-navigation');
const dropdowns = [...document.querySelectorAll('.nav-dropdown')];
const navigationBackdrop = document.querySelector('.navigation-backdrop');

function syncNavigationState() {
  const open = dropdowns.some(dropdown => dropdown.classList.contains('mega-menu') && dropdown.open);
  document.querySelector('.site-header')?.classList.toggle('has-open-menu', open);
  if (navigationBackdrop) navigationBackdrop.hidden = !open;
}

dropdowns.forEach(dropdown => dropdown.addEventListener('toggle', () => {
  if (dropdown.open) dropdowns.forEach(other => { if (other !== dropdown) other.open = false; });
  syncNavigationState();
}));

function closeMobileNavigation() {
  mobileNavigation.classList.add('hidden');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  mobileNavigation.querySelectorAll('details').forEach(group => { group.open = false; });
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  mobileNavigation.classList.toggle('hidden', !open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  dropdowns.forEach((dropdown) => { dropdown.open = false; });
});

mobileNavigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMobileNavigation();
});

document.addEventListener('click', (event) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target)) dropdown.open = false;
  });
  syncNavigationState();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const activeDropdown = dropdowns.find(dropdown => dropdown.open && dropdown.contains(document.activeElement));
    dropdowns.forEach((dropdown) => { dropdown.open = false; });
    if (activeDropdown) activeDropdown.querySelector('summary').focus();
    else if (mobileNavigation.contains(document.activeElement)) menuToggle.focus();
    closeMobileNavigation();
    syncNavigationState();
  }
});

window.matchMedia('(min-width: 1024px)').addEventListener('change', () => {
  closeMobileNavigation();
  dropdowns.forEach(dropdown => { dropdown.open = false; });
  syncNavigationState();
});

(function setupGlassNavigation() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let lastPosition = Math.max(0, window.scrollY);
  let direction = 0;
  let distance = 0;
  let scheduled = false;
  let keyboardFocus = false;
  function show() { header.classList.remove('is-hidden'); }
  function update() {
    scheduled = false;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const position = Math.min(maxScroll, Math.max(0, window.scrollY));
    const delta = position - lastPosition;
    lastPosition = position;
    header.classList.toggle('is-scrolled', position > 12);
    const open = menuToggle.getAttribute('aria-expanded') === 'true' || dropdowns.some((dropdown) => dropdown.open);
    if (position < 80 || open || keyboardFocus) {
      show(); distance = 0; direction = 0; return;
    }
    // The pinned feature section fills the screen: keep the header off its heading.
    const pinned = document.querySelector('.broker-section.is-scroll-driven .broker-scroll-track')?.getBoundingClientRect();
    const headerBottom = header.offsetTop + header.offsetHeight;
    if (pinned && pinned.top < headerBottom && pinned.bottom > headerBottom) {
      header.classList.add('is-hidden'); distance = 0; direction = 0; return;
    }
    if (Math.abs(delta) < .5) return;
    const nextDirection = delta > 0 ? 1 : -1;
    if (nextDirection !== direction) { direction = nextDirection; distance = 0; }
    distance += Math.abs(delta);
    if (direction === -1 && distance >= 4) show();
    if (direction === 1 && distance >= 16) header.classList.add('is-hidden');
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('keydown', (event) => { if (event.key === 'Tab') show(); });
  header.addEventListener('focusin', (event) => {
    keyboardFocus = event.target.matches(':focus-visible');
    show();
  });
  header.addEventListener('focusout', (event) => {
    if (!header.contains(event.relatedTarget)) keyboardFocus = false;
  });
  header.addEventListener('pointerdown', () => { keyboardFocus = false; });
  menuToggle.addEventListener('click', show);
  dropdowns.forEach((dropdown) => dropdown.addEventListener('toggle', () => { if (dropdown.open) show(); }));
  window.addEventListener('pageshow', () => { lastPosition = Math.max(0, window.scrollY); show(); });
  update();
})();

(function setupMarketDirectory() {
  const openButton = document.querySelector('#view-all-markets');
  const directory = document.querySelector('#market-directory');
  const closeButton = document.querySelector('#market-directory-close');
  if (!openButton || !directory || !closeButton) return;
  openButton.addEventListener('click', () => { if (!directory.open) directory.showModal(); });
  closeButton.addEventListener('click', () => directory.close());
  directory.addEventListener('click', (event) => {
    if (event.target !== directory) return;
    const bounds = directory.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) directory.close();
  });
})();

// Keep native scrolling; the second section naturally covers the pinned intro.
(function setupScrollStack() {
  const stack = document.querySelector('main');
  const hero = stack?.querySelector('.hero');
  const cover = stack?.querySelector('.recurring-section');
  if (!hero || !cover) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let scheduled = false;
  let viewportHeight = window.innerHeight;
  let previousProgress = -1;

  function paint() {
    scheduled = false;
    const top = cover.getBoundingClientRect().top;
    const progress = reducedMotion.matches ? 0 : Math.max(0, Math.min(1, 1 - top / viewportHeight));
    if (Math.abs(progress - previousProgress) < .0001) return;
    previousProgress = progress;
    stack.style.setProperty('--cover-progress', progress.toFixed(4));
    cover.style.setProperty('--cover-radius', `${(28 * (1 - progress)).toFixed(2)}px`);
    // Covered content should not receive invisible keyboard focus.
    hero.inert = progress >= .999;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(paint);
  }

  function measure() {
    viewportHeight = Math.max(1, window.innerHeight);
    const heroHeight = hero.getBoundingClientRect().height;
    // A tall mobile intro can be read fully before its final viewport is pinned.
    const pinTop = Math.min(0, viewportHeight - heroHeight);
    stack.style.setProperty('--hero-pin-top', `${pinTop.toFixed(2)}px`);
    previousProgress = -1;
    schedule();
  }

  stack.classList.add('scroll-stack');
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('pageshow', measure);
  reducedMotion.addEventListener('change', measure);
  const observer = new ResizeObserver(measure);
  observer.observe(hero);
  const header = document.querySelector('header');
  if (header) observer.observe(header);
  measure();
})();
// Pages are prerendered, so the copyright year is refreshed in the browser.
const footerYear = document.querySelector('#footer-year');
if (footerYear) footerYear.textContent = String(new Date().getFullYear());

// Local time beside each city on the footer horizon.
(function setupFooterTimes() {
  const clocks = [...document.querySelectorAll('[data-footer-time]')].map(element => ({
    element,
    format: new Intl.DateTimeFormat('en-GB', { timeZone: element.dataset.footerTime, hour: '2-digit', minute: '2-digit' }),
  }));
  if (!clocks.length) return;
  function update() {
    const now = new Date();
    clocks.forEach(({ element, format }) => { element.textContent = format.format(now); });
  }
  update();
  window.setInterval(update, 15000);
})();

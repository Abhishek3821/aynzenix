const tablist = document.querySelector('.broker-tabs');
const tabs = [...tablist.querySelectorAll('[role="tab"]')];
const panel = document.querySelector('#broker-preview-panel');
const previews = [document.querySelector('#broker-preview-a'), document.querySelector('#broker-preview-b')];
const status = document.querySelector('#broker-preview-status');
const mobile = window.matchMedia('(max-width: 767px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const section = document.querySelector('#broker-platform');
const track = section.querySelector('.broker-scroll-track');
const heading = section.querySelector('.broker-heading');
const imageCache = new Map();
let activeImage = 0;
let request = 0;
let activeTab = 0;
let stepDistance = 320;
let pinTop = 24;
let scrollStart = 0;
let scheduled = false;
let manualTarget = null;
let manualTimer = null;

function getScrollStart() {
  // Images and sections above this component can settle after initialization.
  // Read its current position instead of relying on an old document offset.
  return track.getBoundingClientRect().top + window.scrollY - pinTop;
}

function cancelManualScroll() {
  manualTarget = null;
  window.clearTimeout(manualTimer);
  manualTimer = null;
  scheduleScroll();
}

function loadImage(source) {
  if (!imageCache.has(source)) {
    const promise = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Preview unavailable'));
      image.src = source;
    });
    imageCache.set(source, promise);
    promise.catch(() => { imageCache.delete(source); });
  }
  return imageCache.get(source);
}

async function activateTab(tab, focus = false) {
  const revision = ++request;
  const index = tabs.indexOf(tab);
  const featureLabel = document.querySelector('#broker-feature-label');
  const featureStep = document.querySelector('#broker-feature-step');
  if (featureLabel) featureLabel.textContent = tab.dataset.title;
  if (featureStep) featureStep.textContent = `${String(index + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
  const direction = index >= activeTab ? 1 : -1;
  activeTab = index;
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', tab.id);
  panel.setAttribute('aria-busy', 'true');
  if (focus) tab.focus({ preventScroll: true });
  const source = `/images/${tab.dataset.preview}`;
  try {
    await loadImage(source);
    if (revision !== request) return;
    const next = 1 - activeImage;
    previews[next].src = source;
    previews[next].alt = `${tab.dataset.title}: ${tab.dataset.description} Illustrative demo workspace.`;
    previews[next].style.setProperty('--preview-shift', `${direction * 16}px`);
    previews[activeImage].style.setProperty('--preview-shift', `${direction * -16}px`);
    // Keep the current image visible until the replacement has loaded.
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
    if (revision !== request) return;
    previews.forEach((image, index) => {
      image.classList.toggle('is-active', index === next);
      image.setAttribute('aria-hidden', String(index !== next));
    });
    activeImage = next;
    panel.setAttribute('aria-busy', 'false');
    status.textContent = `${tab.dataset.title} preview`;
  } catch {
    if (revision !== request) return;
    panel.setAttribute('aria-busy', 'false');
    status.textContent = 'This preview could not load. Please select another feature or try again.';
  }
}

function chooseTab(index, focus = false) {
  activateTab(tabs[index], focus);
  scrollStart = getScrollStart();
  // Land inside the selected segment, away from either transition boundary.
  const top = Math.max(0, scrollStart + (index + .5) * stepDistance);
  window.clearTimeout(manualTimer);
  manualTarget = top;
  // Scrollbar gestures and browser scroll restoration can end a smooth scroll
  // before its target. Never leave the sequence locked to a clicked tab.
  manualTimer = window.setTimeout(cancelManualScroll, 1800);
  window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  scheduleScroll();
}

tabs.forEach((tab, index) => tab.addEventListener('click', () => chooseTab(index)));
tablist.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  let next;
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabs.length - 1;
  else return;
  event.preventDefault();
  chooseTab(next, true);
});

function syncScroll() {
  scheduled = false;
  const position = window.scrollY;
  scrollStart = getScrollStart();
  if (manualTarget !== null) {
    if (Math.abs(position - manualTarget) > 2) return;
    manualTarget = null;
    window.clearTimeout(manualTimer);
    manualTimer = null;
  }
  const index = Math.max(0, Math.min(tabs.length - 1, Math.floor((position - scrollStart + .5) / stepDistance)));
  if (index !== activeTab) activateTab(tabs[index]);
}

function scheduleScroll() {
  if (scheduled) return;
  scheduled = true;
  window.requestAnimationFrame(syncScroll);
}

function measureScroll() {
  const viewport = Math.max(1, window.innerHeight);
  const portraitMobile = mobile.matches && window.innerHeight >= window.innerWidth;
  const headingHeight = Math.ceil(heading.getBoundingClientRect().height);
  const headingGap = viewport < 500 ? 16 : portraitMobile ? 20 : Math.max(24, Math.min(40, viewport * .045));
  const naturalFrameHeight = portraitMobile ? Math.max(330, Math.min(620, window.innerWidth * .515 + 240)) : 620;
  const frameHeight = Math.max(1, Math.min(naturalFrameHeight, viewport - 32 - headingHeight - headingGap));
  const groupHeight = headingHeight + headingGap + frameHeight;
  pinTop = Math.max(12, (viewport - groupHeight) / 2);
  stepDistance = Math.max(280, Math.min(520, viewport * .65));
  section.style.setProperty('--broker-frame-height', `${frameHeight.toFixed(2)}px`);
  section.style.setProperty('--broker-group-height', `${groupHeight.toFixed(2)}px`);
  section.style.setProperty('--broker-heading-gap', `${headingGap.toFixed(2)}px`);
  section.style.setProperty('--broker-pin-top', `${pinTop.toFixed(2)}px`);
  // Give every tab, including the first and last, a full reading interval.
  track.style.height = `${groupHeight + tabs.length * stepDistance}px`;
  scrollStart = getScrollStart();
  cancelManualScroll();
  tablist.setAttribute('aria-orientation', portraitMobile ? 'horizontal' : 'vertical');
  scheduleScroll();
}

section.classList.add('is-scroll-driven');
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', measureScroll, { passive: true });
window.addEventListener('pageshow', measureScroll);
// Native wheel and touch scrolling remain uninterrupted in both directions.
window.addEventListener('wheel', cancelManualScroll, { passive: true });
window.addEventListener('touchstart', cancelManualScroll, { passive: true });
window.addEventListener('pointerdown', cancelManualScroll, { passive: true });
window.addEventListener('scrollend', cancelManualScroll);
window.addEventListener('keydown', (event) => {
  if (!event.defaultPrevented && ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) cancelManualScroll();
});
mobile.addEventListener('change', measureScroll);
measureScroll();
document.fonts?.ready.then(measureScroll);
if ('ResizeObserver' in window) {
  new ResizeObserver(measureScroll).observe(heading);
}
// Local previews preload once so tab changes need no network round-trip later.
Promise.allSettled(tabs.map((tab) => loadImage(`/images/${tab.dataset.preview}`)));

const slides = [
  ['overview', 'Platform overview'], ['design', 'Intuitive design'],
  ['accounts', 'Flexible accounts'], ['chart', 'Chart trading'],
  ['alerts', 'Smart alerts'], ['mobile', 'Mobile access'],
];
const section = document.querySelector('#platform-gallery');
const stage = document.querySelector('#platform-gallery-stage');
const images = [document.querySelector('#gallery-front-a'), document.querySelector('#gallery-front-b')];
const previousPreview = document.querySelector('#gallery-back-previous');
const nextPreview = document.querySelector('#gallery-back-next');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const cache = new Map();
let current = 0, active = 0, revision = 0, timer = null;
let visible = false, hovered = false, focused = false;
const source = (index) => `/images/showcase-${slides[(index + slides.length) % slides.length][0]}.svg`;

function preload(url) {
  if (!cache.has(url)) {
    const task = new Promise((resolve, reject) => {
      const image = new Image(); image.onload = resolve; image.onerror = reject; image.src = url;
    });
    cache.set(url, task);
    task.catch(() => cache.delete(url));
  }
  return cache.get(url);
}

function schedule() {
  clearTimeout(timer); timer = null;
  if (reducedMotion.matches || !visible || hovered || focused || document.hidden) return;
  timer = setTimeout(() => showSlide(current + 1), 3000);
}

async function showSlide(index, manual = false) {
  const token = ++revision;
  clearTimeout(timer);
  const next = (index + slides.length) % slides.length;
  const direction = index >= current ? 1 : -1;
  try {
    await preload(source(next));
    if (token !== revision) return;
    const replacement = 1 - active;
    images[replacement].src = source(next);
    images[replacement].alt = `${slides[next][1]} in a light trading interface. Illustrative demo workspace.`;
    images[replacement].style.setProperty('--gallery-shift', `${direction * 24}px`);
    images[active].style.setProperty('--gallery-shift', `${direction * -24}px`);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    if (token !== revision) return;
    images.forEach((image, i) => {
      image.classList.toggle('is-active', i === replacement);
      image.setAttribute('aria-hidden', String(i !== replacement));
    });
    active = replacement; current = next;
    previousPreview.src = source(next - 1); nextPreview.src = source(next + 1);
    if (manual) document.querySelector('#gallery-announcement').textContent = `${slides[next][1]}, image ${next + 1} of 6`;
  } catch {
    if (token === revision && manual) document.querySelector('#gallery-announcement').textContent = 'Image could not load. Please try again.';
  }
  if (token === revision) schedule();
}

document.querySelector('#gallery-previous').addEventListener('click', () => showSlide(current - 1, true));
document.querySelector('#gallery-next').addEventListener('click', () => showSlide(current + 1, true));
reducedMotion.addEventListener('change', schedule);
section.addEventListener('mouseenter', () => { hovered = true; schedule(); });
section.addEventListener('mouseleave', () => { hovered = false; schedule(); });
section.addEventListener('focusin', () => { focused = true; schedule(); });
section.addEventListener('focusout', () => setTimeout(() => { focused = section.contains(document.activeElement); schedule(); }, 0));
section.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault(); showSlide(current + (event.key === 'ArrowRight' ? 1 : -1), true);
});
let pointer = null;
stage.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.target.closest('button') || (event.pointerType === 'mouse' && event.button !== 0)) return;
  pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
stage.addEventListener('pointerup', (event) => {
  if (!pointer || pointer.id !== event.pointerId) return;
  const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
  pointer = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showSlide(current + (dx < 0 ? 1 : -1), true);
});
stage.addEventListener('pointercancel', () => { pointer = null; });
stage.addEventListener('dragstart', (event) => event.preventDefault());
document.addEventListener('visibilitychange', schedule);
let loaded = false;
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible && !loaded) { loaded = true; Promise.allSettled(slides.map((_, index) => preload(source(index)))); }
  schedule();
}, { threshold: .25 }).observe(section);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const track = document.querySelector('#fx-products-track');
const previous = document.querySelector('#fx-products-previous');
const next = document.querySelector('#fx-products-next');
if (track && previous && next) {
  const update = () => {
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  };
  const move = direction => {
    const card = track.querySelector('.fx-product-card');
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 16;
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  window.addEventListener('pageshow', update);
  update();
}

const tablist = document.querySelector('.fx-explorer-thumbnails');
if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panel = document.querySelector('#fx-explorer-panel');
  const preview = document.querySelector('#fx-explorer-preview');
  const title = document.querySelector('#fx-explorer-product-title');
  const description = document.querySelector('#fx-explorer-description');
  const link = document.querySelector('#fx-explorer-link');
  const status = document.querySelector('#fx-explorer-status');
  const dialog = document.querySelector('#fx-preview-dialog');
  const dialogImage = document.querySelector('#fx-preview-dialog-image');
  const dialogTitle = document.querySelector('#fx-preview-dialog-title');
  const mobile = window.matchMedia('(max-width: 767px)');
  const cache = new Map();
  let revision = 0;
  const orientation = () => tablist.setAttribute('aria-orientation', mobile.matches ? 'horizontal' : 'vertical');
  orientation();
  mobile.addEventListener('change', orientation);

  function load(source) {
    if (!cache.has(source)) {
      const promise = new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = resolve;
        image.onerror = reject;
        image.src = source;
      });
      cache.set(source, promise);
      promise.catch(() => cache.delete(source));
    }
    return cache.get(source);
  }
  async function activate(tab, focus = false) {
    const request = ++revision;
    if (focus) tab.focus({ preventScroll: true });
    panel.setAttribute('aria-busy', 'true');
    try {
      const source = `/images/${tab.dataset.preview}`;
      await load(source);
      if (request !== revision) return;
      preview.src = source;
      preview.alt = `${tab.dataset.title}: illustrative demo workspace.`;
      title.textContent = tab.dataset.title;
      description.textContent = tab.dataset.description;
      link.href = tab.dataset.href;
      link.querySelector('span').textContent = `Explore ${tab.dataset.title}`;
      panel.setAttribute('aria-labelledby', tab.id);
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panel.setAttribute('aria-busy', 'false');
      status.textContent = `${tab.dataset.title} preview selected.`;
    } catch {
      if (request !== revision) return;
      panel.setAttribute('aria-busy', 'false');
      status.textContent = 'This preview could not load. Please try another preview.';
    }
  }
  tabs.forEach(tab => tab.addEventListener('click', () => activate(tab)));
  tablist.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    let target;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') target = (index + 1) % tabs.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = tabs.length - 1;
    else return;
    event.preventDefault();
    activate(tabs[target], true);
  });
  document.querySelector('#fx-explorer-zoom').addEventListener('click', () => {
    dialogImage.src = preview.src;
    dialogImage.alt = preview.alt;
    dialogTitle.textContent = `${title.textContent} · Illustrative preview`;
    if (!dialog.open) dialog.showModal();
  });
  document.querySelector('#fx-preview-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

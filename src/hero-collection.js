const choices = [...document.querySelectorAll('[data-hero-preview]')];
const image = document.querySelector('#liquidity-image');
const panel = document.querySelector('#liquidity-preview');
const caption = document.querySelector('#liquidity-caption');
const status = document.querySelector('#liquidity-status');
let version = 0;
const cache = new Map();

function load(source) {
  if (!cache.has(source)) {
    const promise = new Promise((resolve, reject) => {
      const preview = new Image();
      preview.onload = resolve;
      preview.onerror = reject;
      preview.src = source;
    });
    cache.set(source, promise);
    promise.catch(() => cache.delete(source));
  }
  return cache.get(source);
}
async function select(choice, focus = false) {
  const request = ++version;
  if (focus) choice.focus({ preventScroll: true });
  panel.setAttribute('aria-busy', 'true');
  try {
    const source = `/images/${choice.dataset.heroPreview}`;
    await load(source);
    if (request !== version) return;
    image.src = source;
    image.alt = choice.dataset.heroAlt;
    caption.textContent = choice.dataset.heroCaption;
    panel.setAttribute('aria-labelledby', choice.id);
    choices.forEach(button => {
      const selected = button === choice;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-busy', 'false');
    status.textContent = `${choice.textContent.trim()} preview selected.`;
  } catch {
    if (request !== version) return;
    panel.setAttribute('aria-busy', 'false');
    status.textContent = 'This preview could not load. Please try another view.';
  }
}
if (image && panel && choices.length) {
  choices.forEach(choice => choice.addEventListener('click', () => select(choice)));
  document.querySelector('.hc-product-tabs').addEventListener('keydown', event => {
    const index = choices.indexOf(event.target);
    if (index < 0) return;
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % choices.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + choices.length) % choices.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = choices.length - 1;
    else return;
    event.preventDefault();
    select(choices[next], true);
  });
}

const section = document.querySelector('#platform-gallery');
const stage = document.querySelector('#platform-gallery-stage');
const announcement = document.querySelector('#gallery-announcement');
const cards = [...stage.querySelectorAll('.gallery-card')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const count = cards.length;
const STIFFNESS = 46;
const DAMPING = 2 * Math.sqrt(STIFFNESS); // Settles without overshooting.

// `position` is the card at the front. It is not wrapped, so the deck always turns the short way.
let position = 0, velocity = 0, target = 0, frame = 0, previousTime = 0, timer = null;
let visible = false, hovered = false, focused = false, drag = null;
let stageWidth = 1, cardWidth = 1;

const wrap = index => ((index % count) + count) % count;
/** Signed distance of a card from the front, from -count/2 to count/2. */
const distance = index => { const d = wrap(index - position); return d > count / 2 ? d - count : d; };

function render() {
  cards.forEach((card, index) => {
    const d = distance(index), side = Math.sign(d), far = Math.abs(d), near = Math.min(far, 1);
    // Between the front and the side a card swings outwards, so the two that swap places pass each other.
    const swing = Math.sin(near * Math.PI);
    const rest = Math.max(0, (stageWidth - cardWidth * .88) / 2);
    const x = side * (near * rest + swing * cardWidth * .2);
    const scale = 1 - near * .12 - Math.max(0, far - 1) * .12;
    card.style.transform = `translate(-50%, -50%) perspective(1600px) translateX(${x.toFixed(2)}px) rotateY(${(-side * (near * 9 + swing * 20)).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    card.style.opacity = Math.max(0, Math.min(1, 2 - far)).toFixed(3);
    card.style.zIndex = Math.round(100 - far * 20);
    card.style.setProperty('--dim', (near ** 2 * .7).toFixed(3));
    card.style.visibility = far >= 2 ? 'hidden' : 'visible';
  });
}

function settle() {
  position = target = wrap(Math.round(target)); velocity = 0;
  cards.forEach((card, index) => card.setAttribute('aria-hidden', String(index !== position)));
  render(); schedule();
}

function tick(time) {
  frame = 0;
  const delta = Math.min((time - previousTime) / 1000, .032); previousTime = time;
  velocity += ((target - position) * STIFFNESS - velocity * DAMPING) * delta;
  position += velocity * delta;
  if (Math.abs(target - position) < .0008 && Math.abs(velocity) < .008) return settle();
  render(); frame = requestAnimationFrame(tick);
}

function run() {
  clearTimeout(timer);
  if (reducedMotion.matches) return settle();
  if (!frame) { previousTime = performance.now(); frame = requestAnimationFrame(tick); }
}

function schedule() {
  clearTimeout(timer); timer = null;
  if (reducedMotion.matches || !visible || hovered || focused || drag || frame || document.hidden) return;
  timer = setTimeout(() => { target += 1; run(); }, 3200);
}

function go(to) {
  target = to;
  const index = wrap(to);
  announcement.textContent = `${cards[index].dataset.title}, image ${index + 1} of ${count}`;
  run();
}

/** Quick repeated presses add up, but never run more than two cards ahead. */
const step = amount => go(Math.abs(target + amount - position) > 2.2 ? target : target + amount);

document.querySelector('#gallery-previous').addEventListener('click', () => step(-1));
document.querySelector('#gallery-next').addEventListener('click', () => step(1));
reducedMotion.addEventListener('change', () => { cancelAnimationFrame(frame); frame = 0; settle(); });
section.addEventListener('mouseenter', () => { hovered = true; schedule(); });
section.addEventListener('mouseleave', () => { hovered = false; schedule(); });
section.addEventListener('focusin', () => { focused = true; schedule(); });
section.addEventListener('focusout', () => setTimeout(() => { focused = section.contains(document.activeElement); schedule(); }, 0));
section.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1);
});

stage.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.target.closest('button') || (event.pointerType === 'mouse' && event.button !== 0)) return;
  clearTimeout(timer);
  drag = { id: event.pointerId, x: event.clientX, from: position, moved: false, lastX: event.clientX, lastTime: event.timeStamp, speed: 0 };
});
stage.addEventListener('pointermove', event => {
  if (!drag || drag.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  if (!drag.moved) {
    if (Math.abs(dx) < 6) return;
    drag.moved = true; drag.from = position; drag.x = event.clientX;
    cancelAnimationFrame(frame); frame = 0;
    stage.setPointerCapture(event.pointerId);
    return;
  }
  const elapsed = Math.max(1, event.timeStamp - drag.lastTime);
  drag.speed = drag.speed * .6 + ((event.clientX - drag.lastX) / elapsed) * .4;
  drag.lastX = event.clientX; drag.lastTime = event.timeStamp;
  if (reducedMotion.matches) return;
  position = drag.from - Math.max(-1, Math.min(1, dx / (cardWidth * .75)));
  render();
});
function release(event, cancelled) {
  if (!drag || drag.id !== event.pointerId) return;
  const { moved, from, x, speed, lastTime } = drag;
  drag = null;
  if (!moved) {
    // A plain click on a card at the side brings it forward.
    const card = document.elementsFromPoint(event.clientX, event.clientY).find(element => element.classList.contains('gallery-card'));
    const d = card && !cancelled ? Math.round(distance(cards.indexOf(card))) : 0;
    return Math.abs(d) === 1 && !frame ? go(target + d) : schedule();
  }
  const dx = event.clientX - x;
  const flick = event.timeStamp - lastTime < 80 && Math.abs(speed) > .35 && Math.sign(speed) === Math.sign(dx);
  const start = Math.round(from);
  velocity = 0;
  go(!cancelled && (flick || Math.abs(dx) > cardWidth * .18) ? start - Math.sign(dx) : start);
}
stage.addEventListener('pointerup', event => release(event, false));
stage.addEventListener('pointercancel', event => release(event, true));
stage.addEventListener('dragstart', event => event.preventDefault());
document.addEventListener('visibilitychange', schedule);

new ResizeObserver(() => { stageWidth = stage.clientWidth; cardWidth = cards[0].offsetWidth; render(); }).observe(stage);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) cards.forEach(card => { card.querySelector('img').loading = 'eager'; });
  schedule();
}, { threshold: .25 }).observe(section);

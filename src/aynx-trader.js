import * as THREE from 'three';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Hero: curved 3D card carousel ---------- */
function initHeroCarousel() {
  const root = document.getElementById('at-hc');
  if (!root) return;
  const hero = root.closest('.at-hero');
  const cards = [...root.querySelectorAll('.at-hc-card')];
  const count = root.querySelector('.at-hc-count b');
  const bar = root.querySelector('.at-hc-progress i');
  const glow = root.querySelector('.at-hc-glow');
  const n = cards.length;
  let active = Math.max(0, cards.findIndex(c => c.dataset.pos === '0'));
  let hovered = false, focused = false, visible = true;
  const pad = v => String(v).padStart(2, '0');

  function render() {
    cards.forEach((card, i) => {
      let p = i - active;
      if (p > n / 2) p -= n;
      if (p < -n / 2) p += n;
      card.dataset.pos = String(p);
      const near = Math.abs(p) <= 2;
      card.toggleAttribute('inert', !near);
      if (near) card.querySelector('img')?.removeAttribute('loading');
    });
    if (count) count.textContent = pad(active + 1);
    if (glow) glow.style.backgroundColor = cards[active].style.getPropertyValue('--glow') || '';
  }
  const go = i => { active = (i + n) % n; render(); };

  // Autoplay is driven by the progress bar's CSS animation: when it ends, the next card comes in.
  const auto = () => bar && !reduceMotion.matches;
  function syncPause() {
    root.classList.toggle('is-static', !auto());
    root.classList.toggle('is-paused', hovered || focused || !visible || document.hidden);
  }
  function restart() {
    if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
    syncPause();
  }
  bar?.addEventListener('animationend', () => { if (auto()) { go(active + 1); restart(); } });
  reduceMotion.addEventListener?.('change', syncPause);

  cards.forEach((card, i) => card.querySelector('.at-hc-hit')?.addEventListener('click', () => { if (i !== active) { go(i); restart(); } }));
  root.querySelectorAll('.at-hc-btn').forEach(btn => btn.addEventListener('click', () => { go(active + Number(btn.dataset.dir)); restart(); }));
  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); restart(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); restart(); }
  });
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovered = true; syncPause(); } });
  root.addEventListener('pointerleave', () => { hovered = false; syncPause(); });
  root.addEventListener('focusin', () => { focused = true; syncPause(); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { focused = false; syncPause(); } });
  document.addEventListener('visibilitychange', syncPause);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; syncPause(); }, { threshold: 0.2 }).observe(root);

  // Swipe
  let x0 = null;
  const stage = root.querySelector('.at-hc-stage');
  stage.addEventListener('pointerdown', e => { x0 = e.clientX; });
  stage.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { go(active + (dx < 0 ? 1 : -1)); restart(); }
  });
  stage.addEventListener('pointercancel', () => { x0 = null; });

  // Mouse parallax: title, arc and glow drift at different depths
  if (hero && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0, nx = 0, ny = 0;
    hero.addEventListener('pointermove', e => {
      if (reduceMotion.matches) return;
      const r = hero.getBoundingClientRect();
      nx = (e.clientX - r.left) / r.width - 0.5;
      ny = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        hero.style.setProperty('--px', nx.toFixed(3));
        hero.style.setProperty('--py', ny.toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', '0'); hero.style.setProperty('--py', '0'); });
  }

  render();
  restart();
  initTicker(hero);
}

// Hero ticker: duplicate the list for a seamless loop, then nudge prices so it feels live.
function initTicker(hero) {
  const track = hero?.querySelector('.at-tick-track');
  if (!track) return;
  const base = [...track.children];
  base.forEach(li => track.appendChild(li.cloneNode(true)));
  if (reduceMotion.matches) return;
  const rows = base.map((li, i) => {
    const txt = li.querySelector('.at-tick-p').textContent;
    const dec = (txt.split('.')[1] || '').length;
    return { i, dec, v: parseFloat(txt.replace(/,/g, '')), comma: txt.includes(',') };
  });
  const fmt = (r) => r.comma ? r.v.toLocaleString('en-US', { minimumFractionDigits: r.dec, maximumFractionDigits: r.dec }) : r.v.toFixed(r.dec);
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(track);
  setInterval(() => {
    if (!visible || document.hidden) return;
    const r = rows[Math.floor(Math.random() * rows.length)];
    const up = Math.random() > 0.5;
    r.v = Math.max(0, r.v * (1 + (up ? 1 : -1) * (0.0002 + Math.random() * 0.0006)));
    [track.children[r.i], track.children[r.i + rows.length]].forEach(li => {
      const p = li.querySelector('.at-tick-p');
      p.textContent = fmt(r);
      p.classList.remove('is-up', 'is-down');
      void p.offsetWidth;
      p.classList.add(up ? 'is-up' : 'is-down');
      setTimeout(() => p.classList.remove('is-up', 'is-down'), 120);
    });
  }, 900);
}

/* ---------- 2. 3D candlestick field ---------- */
function initDepth() {
  const stage = document.getElementById('at-depth-stage');
  const canvas = document.getElementById('at-depth-canvas');
  const buttons = [...document.querySelectorAll('.at-depth-switch button')];
  if (!stage || !canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    stage.classList.add('is-fallback');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0, 0);

  const ROWS = 5, COLS = 46, GAP_X = 1, GAP_Z = 2.6;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0c14, 26, 62);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);

  scene.add(new THREE.AmbientLight(0xffffff, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(10, 18, 14);
  scene.add(key);
  const glow = new THREE.PointLight(0x9a6cff, 18, 40, 1.6);
  glow.position.set(-6, 6, 4);
  scene.add(glow);

  const grid = new THREE.GridHelper(80, 80, 0x3b2d63, 0x1d1832);
  grid.position.set(0, -0.02, -(ROWS - 1) * GAP_Z / 2);
  scene.add(grid);

  // Seeded random walk per asset class so the picture is the same on every load.
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rows = [];
  for (let r = 0; r < ROWS; r++) {
    const candles = [];
    let price = 50, drift = (rand() - 0.42) * 0.9;
    for (let c = 0; c < COLS; c++) {
      if (c % 9 === 0) drift = (rand() - 0.45) * 1.1;
      const open = price;
      const close = open + drift + (rand() - 0.5) * 3.2;
      const high = Math.max(open, close) + rand() * 1.4;
      const low = Math.min(open, close) - rand() * 1.4;
      candles.push({ open, close, high, low });
      price = close;
    }
    const min = Math.min(...candles.map(k => k.low));
    const max = Math.max(...candles.map(k => k.high));
    const scale = 6.5 / (max - min);
    rows.push(candles.map(k => ({ open: (k.open - min) * scale + 0.3, close: (k.close - min) * scale + 0.3, high: (k.high - min) * scale + 0.3, low: (k.low - min) * scale + 0.3, up: k.close >= k.open })));
  }

  const count = ROWS * COLS;
  const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.05 });
  const wickMat = new THREE.MeshBasicMaterial();
  const bodies = new THREE.InstancedMesh(new THREE.BoxGeometry(0.62, 1, 0.62), bodyMat, count);
  const wicks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 1, 0.07), wickMat, count);
  const field = new THREE.Group();
  field.add(bodies, wicks);
  scene.add(field);

  const UP = new THREE.Color(0x3acac8), DOWN = new THREE.Color(0xdc7d9e), DIM = new THREE.Color(0x2c2645);
  const level = new Array(ROWS).fill(0);
  let selected = 0;
  level[0] = 1;
  const m = new THREE.Matrix4(), color = new THREE.Color();
  const pos = new THREE.Vector3(), quat = new THREE.Quaternion(), scl = new THREE.Vector3();

  function layout(time) {
    for (let r = 0; r < ROWS; r++) {
      const lift = level[r];
      const squash = 0.45 + 0.55 * lift;
      const z = -r * GAP_Z + lift * 1.2;
      rows[r].forEach((k, c) => {
        const i = r * COLS + c;
        const x = (c - COLS / 2) * GAP_X;
        let close = k.close;
        if (c === COLS - 1 && time !== undefined) close += Math.sin(time * 2.2) * 0.25 * lift; // the live candle breathes
        const top = Math.max(k.open, close), bottom = Math.min(k.open, close);
        const h = Math.max(top - bottom, 0.08) * squash;
        pos.set(x, bottom * squash + h / 2, z); scl.set(1, h, 1);
        bodies.setMatrixAt(i, m.compose(pos, quat, scl));
        const wh = (k.high - k.low) * squash;
        pos.set(x, k.low * squash + wh / 2, z); scl.set(1, wh, 1);
        wicks.setMatrixAt(i, m.compose(pos, quat, scl));
        color.copy(DIM).lerp(k.up ? UP : DOWN, 0.18 + 0.82 * lift);
        bodies.setColorAt(i, color);
        wicks.setColorAt(i, color);
      });
    }
    bodies.instanceMatrix.needsUpdate = wicks.instanceMatrix.needsUpdate = true;
    bodies.instanceColor.needsUpdate = wicks.instanceColor.needsUpdate = true;
  }

  const target = new THREE.Vector3(), look = new THREE.Vector3();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let mobile = false;

  function resize() {
    const { width, height } = stage.getBoundingClientRect();
    if (!width || !height) return;
    // Side-by-side layout (wide screens): copy on the left, so push the scene into the right part of the canvas.
    // Stacked layout: the stage is its own band below the copy, so centre the scene.
    mobile = window.innerWidth <= 1100;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = mobile ? (width < 600 ? 27 : 34) : 36;
    if (mobile) camera.clearViewOffset();
    else camera.setViewOffset(width, height, -width * 0.27, 0, width, height);
    camera.updateProjectionMatrix();
  }

  function aim(snap) {
    const rowZ = -selected * GAP_Z + 1.2;
    target.set(mobile ? 1 : -3, mobile ? 3.6 : 3.4, rowZ);
    if (snap) look.copy(target); else look.lerp(target, 0.06);
    camera.position.set(look.x + 13 + pointer.x * 4, 10 + pointer.y * -2.5, look.z + 19);
    camera.lookAt(look);
  }

  let visible = false, frame = 0, start = performance.now();
  function tick(now) {
    frame = 0;
    const t = (now - start) / 1000;
    let moving = false;
    for (let r = 0; r < ROWS; r++) {
      const goal = r === selected ? 1 : 0;
      level[r] += (goal - level[r]) * 0.08;
      if (Math.abs(goal - level[r]) > 0.002) moving = true; else level[r] = goal;
    }
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    layout(reduceMotion.matches ? undefined : t);
    aim(false);
    renderer.render(scene, camera);
    if (visible && (!reduceMotion.matches || moving || look.distanceTo(target) > 0.01)) frame = requestAnimationFrame(tick);
  }
  const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };

  resize(); layout(); aim(true); renderer.render(scene, camera);
  new ResizeObserver(() => { resize(); aim(true); renderer.render(scene, camera); }).observe(stage);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) kick(); }, { rootMargin: '120px' }).observe(stage);

  const section = stage.closest('.at-depth');
  section.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || reduceMotion.matches) return;
    const rect = section.getBoundingClientRect();
    pointer.tx = (e.clientX - rect.left) / rect.width - 0.5;
    pointer.ty = (e.clientY - rect.top) / rect.height - 0.5;
    kick();
  });
  section.addEventListener('pointerleave', () => { pointer.tx = pointer.ty = 0; kick(); });

  buttons.forEach(button => button.addEventListener('click', () => {
    selected = Number(button.dataset.row);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    kick();
  }));
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); stage.classList.add('is-fallback'); });
}

/* ---------- 3. Tools tabs ---------- */
function initTools() {
  const tabs = [...document.querySelectorAll('.at-tools-list [role="tab"]')];
  const panel = document.getElementById('at-panel');
  const img = document.getElementById('at-tools-img');
  const caption = document.getElementById('at-tools-caption');
  if (!tabs.length || !img) return;
  let swap;
  function select(tab, focus) {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    caption.textContent = tab.dataset.caption;
    if (focus) tab.focus();
    if (img.getAttribute('src') === tab.dataset.src) return;
    clearTimeout(swap);
    const apply = () => { img.src = tab.dataset.src; img.alt = tab.dataset.alt; img.classList.remove('is-swapping'); };
    if (reduceMotion.matches) return apply();
    img.classList.add('is-swapping');
    swap = setTimeout(apply, 200);
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) { e.preventDefault(); select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
}

/* ---------- 4. Image slider: arrows, dots, swipe, keyboard, gentle autoplay ---------- */
const dotClass = 'h-[8px] w-[8px] cursor-pointer rounded-[999px] bg-[#ffffff73] [transition:width_.35s,background_.35s] motion-reduce:[transition:none] '
  + 'aria-[current=true]:w-[26px] aria-[current=true]:bg-white focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-white';

function initSlider() {
  const slider = document.getElementById('at-slider');
  if (!slider) return;
  const track = slider.querySelector('.at-slides');
  const slides = [...track.children];
  const dotsBox = slider.querySelector('.at-slide-dots');
  const count = slides.length;
  if (count < 2) { slider.querySelectorAll('.at-slide-btn, .at-slide-dots').forEach(el => el.remove()); return; }
  let index = 0, timer = 0, hovering = false, visible = false;

  const dots = slides.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = dotClass;
    dot.setAttribute('aria-label', `Show image ${i + 1} of ${count}`);
    dot.addEventListener('click', () => { go(i); restart(); });
    dotsBox.appendChild(dot);
    return dot;
  });
  slides.forEach((slide, i) => slide.setAttribute('aria-label', `${i + 1} of ${count}`));

  function go(next) {
    index = (next + count) % count;
    track.style.transform = `translateX(${-index * 100}%)`;
    slides.forEach((slide, i) => slide.toggleAttribute('inert', i !== index));
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
  }
  const autoplay = !reduceMotion.matches;
  function restart() {
    clearInterval(timer);
    if (autoplay && visible && !hovering && !document.hidden) timer = setInterval(() => go(index + 1), 5000);
  }

  slider.querySelector('.at-slide-prev').addEventListener('click', () => { go(index - 1); restart(); });
  slider.querySelector('.at-slide-next').addEventListener('click', () => { go(index + 1); restart(); });
  slider.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); restart(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); restart(); }
  });
  slider.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovering = true; restart(); } });
  slider.addEventListener('pointerleave', () => { hovering = false; restart(); });
  slider.addEventListener('focusin', () => { hovering = true; restart(); });
  slider.addEventListener('focusout', () => { hovering = false; restart(); });
  document.addEventListener('visibilitychange', restart);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); }, { threshold: 0.35 }).observe(slider);

  // Swipe / drag
  let startX = 0, dx = 0, dragging = false;
  slider.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    dragging = true; startX = e.clientX; dx = 0;
    slider.classList.add('is-dragging');
    slider.setPointerCapture(e.pointerId);
  });
  slider.addEventListener('pointermove', e => {
    if (!dragging) return;
    dx = e.clientX - startX;
    track.style.transform = `translateX(calc(${-index * 100}% + ${dx}px))`;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    slider.classList.remove('is-dragging');
    const threshold = Math.min(80, slider.clientWidth * 0.12);
    go(dx < -threshold ? index + 1 : dx > threshold ? index - 1 : index);
    restart();
  };
  slider.addEventListener('pointerup', endDrag);
  slider.addEventListener('pointercancel', endDrag);

  go(0);
}

/* ---------- 6. Device stage tilt ---------- */
function initDevices() {
  const stage = document.getElementById('at-devices-stage');
  const rig = stage?.querySelector('.at-devices-rig');
  if (!rig) return;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || reduceMotion.matches) return;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    rig.style.setProperty('--ry', `${-18 + x * 22}deg`);
    rig.style.setProperty('--rx', `${10 - y * 14}deg`);
  });
  stage.addEventListener('pointerleave', () => { rig.style.removeProperty('--ry'); rig.style.removeProperty('--rx'); });
}

/* ---------- 7. White-label preview ---------- */
function initBrand() {
  const form = document.getElementById('at-brand-form');
  const preview = document.getElementById('at-brand-preview');
  if (!form || !preview) return;
  const section = form.closest('.at-brand');
  const name = document.getElementById('at-brand-name');
  const label = document.getElementById('at-app-name');
  const logo = document.getElementById('at-app-logo');
  const update = () => {
    const value = name.value.trim() || 'Your brand';
    label.textContent = value;
    logo.textContent = value.charAt(0).toUpperCase();
    section.style.setProperty('--accent', form.querySelector('input[name="at-accent"]:checked').value);
    preview.classList.toggle('is-light', form.querySelector('input[name="at-mode"]:checked').value === 'light');
    preview.setAttribute('aria-label', `Live preview of a trading screen branded ${value}`);
  };
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();
}

initHeroCarousel();
initSlider();
initDepth();
initTools();
initDevices();
initBrand();

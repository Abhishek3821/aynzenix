import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const art = document.querySelector('#recurring-art');
const canvas = document.querySelector('#recurring-canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const companion = document.querySelector('#ai-companion');
new IntersectionObserver(([entry]) => companion.classList.toggle('is-visible', entry.isIntersecting)).observe(companion);

const COLUMNS = 6;
const SPACING = 1.3;
const MAX_COINS = 84; // 4 + 8 + ... + 24, the weekly plan.
const FRAME_HEIGHT = 5;
// Fewer purchases get thicker coins, so every plan fills the stage.
const THICKNESS = { 1: 0.5, 2: 0.33, 4: 0.205 };
const RADIUS = { 25: 0.42, 50: 0.47, 100: 0.52, 250: 0.58 };
const columnX = column => (column - (COLUMNS - 1) / 2) * SPACING;

/** A coin of radius 1 and height 1 with a raised rim. */
function coinGeometry() {
  const profile = [[0, 0], [.94, 0], [1, .1], [1, .86], [.96, .97], [.84, .97], [.79, .84], [0, .84]];
  return new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 56).toNonIndexed();
}

function shadowTexture() {
  const image = document.createElement('canvas');
  image.width = image.height = 128;
  const context = image.getContext('2d');
  const shade = context.createRadialGradient(64, 64, 18, 64, 64, 64);
  shade.addColorStop(0, '#4a2b8c8c'); shade.addColorStop(.5, '#4a2b8c33'); shade.addColorStop(1, '#4a2b8c00');
  context.fillStyle = shade; context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(image);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Falls from 1 to 0 and bounces twice, for progress 0..1. */
function fall(t) {
  if (t < .55) return 1 - (t / .55) ** 2;
  if (t < .82) return .1 * (1 - ((t - .685) / .135) ** 2);
  return .025 * (1 - ((t - .91) / .09) ** 2);
}

function initialize() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 3.6, -3.6, .1, 60);
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(room, .04).texture;
    scene.environmentIntensity = .75;
    room.dispose(); pmrem.dispose();
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(-5, 8, 7); scene.add(key);

    const group = new THREE.Group(); scene.add(group);
    const coins = new THREE.InstancedMesh(coinGeometry(), new THREE.MeshStandardMaterial({ metalness: .3, roughness: .32 }), MAX_COINS);
    coins.frustumCulled = false;
    group.add(coins);
    const shadowMaterial = new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false });
    const shadows = Array.from({ length: COLUMNS }, (_, column) => {
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMaterial);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(columnX(column) + .1, -.01, .05);
      group.add(shadow);
      return shadow;
    });

    const purple = new THREE.Color(0x7543d6), cyan = new THREE.Color(0x3acac8);
    const totals = [...art.querySelectorAll('[data-total]')], weeks = [...art.querySelectorAll('[data-week]')];
    const placement = new THREE.Object3D(), point = new THREE.Vector3();
    let plan = [], perBlock = 0, thickness = 0, radius = 0, targetRadius = 0, clock = 0, tilt = 0, targetTilt = 0;
    let visible = true, lost = false, dirty = true, width = 1, height = 1;

    function readPlan() {
      targetRadius = RADIUS[art.dataset.amount] ?? .5;
      if (!radius || reducedMotion.matches) radius = targetRadius;
      const next = Number(art.dataset.perBlock);
      if (next !== perBlock) {
        perBlock = next; thickness = THICKNESS[next] ?? .3; plan = []; clock = 0;
        for (let column = 0; column < COLUMNS; column++) {
          const count = perBlock * (column + 1);
          for (let level = 0; level < count; level++) {
            plan.push({ column, level, start: column * .12 + (level / count) * .55, turn: Math.sin(column * 7 + level * 13) });
            coins.setColorAt(plan.length - 1, level >= count - perBlock ? cyan : purple);
          }
        }
        coins.count = plan.length;
        coins.instanceColor.needsUpdate = true;
      }
      dirty = true;
    }

    function place(label, x, y, z, above) {
      point.set(x, y, z).applyMatrix4(group.matrixWorld).project(camera);
      const left = (point.x + 1) / 2 * width, top = (1 - point.y) / 2 * height;
      label.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) translate(-50%, ${above ? '-100%' : '0'})`;
    }

    function draw() {
      const tops = new Array(COLUMNS).fill(0);
      plan.forEach((item, index) => {
        const progress = reducedMotion.matches ? 1 : THREE.MathUtils.clamp((clock - item.start) / .7, 0, 1);
        const y = item.level * thickness + (progress < 1 ? fall(progress) * 3.2 : 0);
        const size = radius * Math.min(1, progress * 5);
        // Tiny offsets make the stacks look placed by hand.
        placement.position.set(columnX(item.column) + item.turn * .018, y, item.turn * .014);
        placement.scale.set(Math.max(size, .0001), thickness * .97, Math.max(size, .0001));
        placement.updateMatrix();
        coins.setMatrixAt(index, placement.matrix);
        if (progress > .5) tops[item.column] = Math.max(tops[item.column], (item.level + 1) * thickness);
      });
      coins.instanceMatrix.needsUpdate = true;
      shadows.forEach(shadow => shadow.scale.setScalar(radius * 3.3));
      group.rotation.y = tilt;
      group.updateMatrixWorld(true);
      totals.forEach((label, column) => {
        place(label, columnX(column), tops[column] + .3, 0, true);
        label.style.opacity = tops[column] ? 1 : 0;
      });
      weeks.forEach((label, column) => place(label, columnX(column) + .17, -.05, .95, false));
      renderer.render(scene, camera);
      dirty = false;
    }

    function resize() {
      if (lost) return;
      width = Math.max(1, art.clientWidth); height = Math.max(1, art.clientHeight);
      renderer.setSize(width, height, false);
      camera.position.set(2.2, FRAME_HEIGHT / 2 + 3.4, 12);
      camera.lookAt(0, FRAME_HEIGHT / 2, 0);
      // Fit the tallest plan, leaving room for the labels above and below.
      const halfWidth = COLUMNS * SPACING / 2 + .12, halfHeight = FRAME_HEIGHT / 2 + .55;
      const usable = Math.max(120, height - 64);
      const unit = Math.min(width / (halfWidth * 2), usable / (halfHeight * 2));
      camera.left = -width / unit / 2; camera.right = width / unit / 2;
      // Sit the stacks on the lower edge.
      const below = FRAME_HEIGHT / 2 + .35 + 34 / unit;
      camera.bottom = -below; camera.top = height / unit - below;
      camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      dirty = true;
    }

    readPlan(); resize(); draw();
    art.classList.add('is-ready');
    new ResizeObserver(resize).observe(art);
    new MutationObserver(readPlan).observe(art, { attributes: true, attributeFilter: ['data-amount', 'data-per-block'] });
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; dirty = true; }).observe(art);
    reducedMotion.addEventListener('change', () => { tilt = targetTilt = 0; radius = targetRadius; dirty = true; });
    art.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      const box = art.getBoundingClientRect();
      targetTilt = ((event.clientX - box.left) / box.width - .5) * .36;
    });
    art.addEventListener('pointerleave', () => { targetTilt = 0; });
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault(); lost = true; renderer.setAnimationLoop(null);
      canvas.hidden = true; art.classList.remove('is-ready');
    });

    const duration = COLUMNS * .12 + .55 + .7;
    let previousTime = 0;
    renderer.setAnimationLoop(time => {
      const delta = Math.min((time - previousTime) / 1000, .05); previousTime = time;
      if (!visible || document.hidden) return;
      if (!reducedMotion.matches) {
        if (clock < duration) { clock += delta; dirty = true; }
        const ease = 1 - Math.exp(-delta * 9);
        if (Math.abs(targetTilt - tilt) > .0005) { tilt += (targetTilt - tilt) * ease; dirty = true; }
        if (Math.abs(targetRadius - radius) > .0005) { radius += (targetRadius - radius) * ease; dirty = true; }
      }
      if (dirty) draw();
    });
  } catch (error) {
    renderer?.setAnimationLoop(null); renderer?.dispose();
    canvas.hidden = true; art.classList.remove('is-ready');
    console.warn('Recurring investing is using its simple stack illustration.', error);
  }
}

// Wait until the stacks are well in view, so the coins are seen landing.
const start = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  start.disconnect(); initialize();
}, { threshold: .3 });
start.observe(art);

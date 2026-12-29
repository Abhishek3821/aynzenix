import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { bodyGeometry, makeCoin } from './coin.js';

const canvas = document.querySelector('#forex-coins');
const upright = window.matchMedia('(max-aspect-ratio: 1/1)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Places: [x, y, size, depth]. `wide` is a share of half the view. `tall` is for upright screens, in units of
// half the free space below the buttons.
const coins = [
  { sign: 'euro', color: 0x7d4fe0, signColor: 0xe6dbff, wide: [-.8, .16, 1.5, 0], tall: [-.98, .1, .84, 0], turn: .55, lean: .16 },
  { sign: 'dollar', color: 0x25a9aa, signColor: 0xdcfffb, wide: [.81, -.1, 1.62, 0], tall: [.92, -.02, .94, 0], turn: -.55, lean: -.14 },
  { sign: 'pound', color: 0xa8487e, signColor: 0xffe3f1, wide: [.6, .7, .72, -2], tall: [-.1, .56, .4, 0], turn: -.7, lean: .25 },
  { sign: 'yen', color: 0x55617c, signColor: 0xcfe0ff, wide: [-.57, -.5, .8, -1.5], tall: [-.08, -.5, .46, 0], turn: .75, lean: -.22 },
];

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(13, 1, 1, 80);
  // A long lens, so that the coins near the sides stay round.
  camera.position.z = 30.6;
  const room = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, .03).texture;
  scene.environmentIntensity = .9;
  room.dispose(); pmrem.dispose();
  for (const [color, power, x, y, z] of [[0xffffff, 1.1, -3, 8, 6], [0x9d6bff, 5, 0, -7, 3], [0x5fe6e0, 1.5, -9, 3, 1], [0x9fb4e6, 2.6, 9, 3, 3]]) {
    const light = new THREE.DirectionalLight(color, power);
    light.position.set(x, y, z); scene.add(light);
  }
  const body = bodyGeometry();
  const groups = coins.map(item => { const coin = makeCoin(body, item.sign, item.color, item.signColor); scene.add(coin); return coin; });

  let clock = 0, previousTime = 0, visible = true, dirty = true, pointerX = 0, pointerY = 0, lookX = 0, lookY = 0, band = null;

  /** The free space for the coins on upright screens, as shares of half the canvas height. */
  function measureBand() {
    if (!upright.matches) return null;
    const box = canvas.getBoundingClientRect(), half = box.height / 2;
    const top = document.querySelector('[data-coins-below]').getBoundingClientRect().bottom - box.top;
    return { center: 1 - (top + box.height) / 2 / half, unit: Math.max(.05, Math.min((box.height - top) / 2, box.width * .27) / half) };
  }

  function draw() {
    // On reduced motion the coins are shown already in place.
    const time = reducedMotion.matches ? 6 : clock;
    groups.forEach((coin, index) => {
      const item = coins[index], [x, y, size, depth] = band ? item.tall : item.wide;
      const halfHeight = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * (camera.position.z - depth);
      const arrive = 1 - (1 - THREE.MathUtils.clamp((time - index * .12) / 1.5, 0, 1)) ** 4;
      const near = 1 + depth * .2;
      const baseX = band ? x * band.unit * halfHeight : x * halfHeight * camera.aspect;
      const baseY = band ? (band.center + y * band.unit) * halfHeight : y * halfHeight;
      const float = band ? .04 : .09;
      coin.position.set(baseX + lookX * .22 * near, baseY - (1 - arrive) * 1.6 * halfHeight + Math.sin(time * .7 + index * 1.7) * float - lookY * .16 * near, depth);
      coin.rotation.set(.12 + Math.sin(time * .5 + index) * .07 + lookY * .12, item.turn + Math.sin(time * .45 + index * 2) * .22 + lookX * .22 + (1 - arrive) * 5, item.lean);
      const fit = band ? band.unit * halfHeight : Math.min(1.12, camera.aspect / 2);
      coin.scale.setScalar(size * fit);
    });
    renderer.render(scene, camera);
    dirty = false;
  }

  function resize() {
    const width = Math.max(1, canvas.clientWidth), height = Math.max(1, canvas.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    band = measureBand();
    draw();
  }

  resize();
  canvas.classList.add('is-ready');
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; dirty = true; }).observe(canvas);
  reducedMotion.addEventListener('change', () => { lookX = lookY = pointerX = pointerY = 0; dirty = true; });
  canvas.parentElement.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointerX = event.clientX / window.innerWidth * 2 - 1; pointerY = event.clientY / window.innerHeight * 2 - 1;
  });
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); renderer.setAnimationLoop(null); canvas.classList.remove('is-ready'); });
  renderer.setAnimationLoop(now => {
    const delta = Math.min((now - previousTime) / 1000, .1); previousTime = now;
    if (!visible || document.hidden) return;
    if (reducedMotion.matches) { if (dirty) draw(); return; }
    clock += delta;
    const ease = 1 - Math.exp(-delta * 4);
    lookX += (pointerX - lookX) * ease; lookY += (pointerY - lookY) * ease;
    draw();
  });
}

// Without WebGL the hero still reads well: only the coins are missing.
try { start(); } catch (error) { console.warn('The forex hero is shown without its coins.', error); }

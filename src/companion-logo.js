import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const orb = document.querySelector('#companion-logo-orb');
const canvas = document.querySelector('#companion-logo-canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (orb && canvas) {
  let renderer;
  let initializePromise;
  let draw;
  let resize;
  let dispose;
  let visible = false;
  let lost = false;
  let destroyed = false;
  let frame = 0;
  let previousTime = 0;
  let elapsed = 0;

  async function initialize() {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    const source = await new THREE.TextureLoader().loadAsync('/images/aynzenixLogo2-BY5WS16M.webp');
    if (destroyed) { source.dispose(); renderer.dispose(); return; }
    // Preserve only the logo pixels; no disc or background is drawn.
    const artwork = document.createElement('canvas');
    artwork.width = artwork.height = 512;
    const context = artwork.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Logo texture unavailable');
    context.drawImage(source.image, 0, 0, 512, 512);
    source.dispose();
    const pixels = context.getImageData(0, 0, 512, 512);
    for (let i = 0; i < pixels.data.length; i += 4) {
      if (pixels.data[i + 3] < 50 || Math.max(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]) < 28) pixels.data[i + 3] = 0;
    }
    context.putImageData(pixels, 0, 0);
    const texture = new THREE.CanvasTexture(artwork);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 30);
    camera.position.set(0, .08, 3.65);
    camera.lookAt(0, 0, 0);
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xf4eaff, 0x151124, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x3acac8, 3);
    rim.position.set(3, 1, -2);
    scene.add(rim);
    const violet = new THREE.DirectionalLight(0xb899f5, 2.2);
    violet.position.set(-3, 0, -1);
    scene.add(violet);

    const medallion = new THREE.Group();
    scene.add(medallion);
    const logoSize = 2.05;
    const depth = .13;
    const faceGeometry = new THREE.PlaneGeometry(logoSize, logoSize);
    const faceMaterial = new THREE.MeshStandardMaterial({ map: texture, emissiveMap: texture, emissive: 0xffffff, emissiveIntensity: .16, alphaTest: .25, transparent: true, roughness: .35, metalness: .12 });
    const front = new THREE.Mesh(faceGeometry, faceMaterial);
    front.position.z = depth / 2;
    const back = new THREE.Mesh(faceGeometry, faceMaterial);
    back.position.z = -depth / 2;
    back.rotation.y = Math.PI;
    medallion.add(front, back);

    // Build actual side walls along the logo silhouette, including its lettering.
    const resolution = 256;
    const mask = new Uint8Array(resolution * resolution);
    const sample = (x, y) => ((y * 2 + 1) * 512 + x * 2 + 1) * 4;
    for (let y = 0; y < resolution; y++) for (let x = 0; x < resolution; x++) {
      mask[y * resolution + x] = pixels.data[sample(x, y) + 3] >= 64 ? 1 : 0;
    }
    const filled = (x, y) => x >= 0 && y >= 0 && x < resolution && y < resolution && mask[y * resolution + x];
    const positions = [];
    const colors = [];
    const color = new THREE.Color();
    const wall = (x1, y1, x2, y2, offset) => {
      const ax = (x1 / resolution - .5) * logoSize;
      const ay = (.5 - y1 / resolution) * logoSize;
      const bx = (x2 / resolution - .5) * logoSize;
      const by = (.5 - y2 / resolution) * logoSize;
      const z = depth / 2;
      positions.push(ax, ay, z, bx, by, z, bx, by, -z, ax, ay, z, bx, by, -z, ax, ay, -z);
      color.setRGB(pixels.data[offset] / 255, pixels.data[offset + 1] / 255, pixels.data[offset + 2] / 255).convertSRGBToLinear();
      for (let vertex = 0; vertex < 6; vertex++) colors.push(color.r, color.g, color.b);
    };
    for (let y = 0; y < resolution; y++) for (let x = 0; x < resolution; x++) {
      if (!filled(x, y)) continue;
      const offset = sample(x, y);
      if (!filled(x, y - 1)) wall(x, y, x + 1, y, offset);
      if (!filled(x + 1, y)) wall(x + 1, y, x + 1, y + 1, offset);
      if (!filled(x, y + 1)) wall(x + 1, y + 1, x, y + 1, offset);
      if (!filled(x - 1, y)) wall(x, y + 1, x, y, offset);
    }
    const sideGeometry = new THREE.BufferGeometry();
    sideGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    sideGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    sideGeometry.computeVertexNormals();
    medallion.add(new THREE.Mesh(sideGeometry, new THREE.MeshPhysicalMaterial({ vertexColors: true, side: THREE.DoubleSide, metalness: .45, roughness: .28, clearcoat: 1 })));

    draw = () => {
      const time = reducedMotion.matches ? 0 : elapsed;
      medallion.rotation.set(Math.sin(time * .35) * .065, time * (Math.PI * 2 / 16), -.06);
      medallion.position.y = Math.sin(time * .55) * .035;
      renderer.render(scene, camera);
    };
    resize = () => {
      const width = orb.clientWidth;
      const height = orb.clientHeight;
      if (!width || !height || lost || destroyed) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = Math.max(3.65, 3.65 / camera.aspect);
      camera.updateProjectionMatrix();
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(orb);
    dispose = () => {
      observer.disconnect();
      const geometries = new Set();
      const materials = new Set();
      scene.traverse(object => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.material) materials.add(object.material);
      });
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(material => material.dispose());
      texture.dispose();
      environment.dispose();
      renderer.dispose();
    };
    resize();
    orb.classList.add('is-ready');
  }

  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || lost || destroyed || reducedMotion.matches) return;
    elapsed += previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
    previousTime = time;
    draw();
    frame = window.requestAnimationFrame(tick);
  }
  function update() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    if (!visible || document.hidden || lost || destroyed) return;
    if (!draw) {
      if (!initializePromise) initializePromise = initialize().then(update).catch(() => {
        lost = true;
        renderer?.dispose();
        orb.classList.remove('is-ready');
      });
      return;
    }
    draw();
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(orb);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    window.cancelAnimationFrame(frame);
    orb.classList.remove('is-ready');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false;
    resize?.();
    if (draw) orb.classList.add('is-ready');
    update();
  });
  window.addEventListener('pagehide', event => {
    window.cancelAnimationFrame(frame);
    if (!event.persisted) { destroyed = true; dispose?.(); }
  });
}

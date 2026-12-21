import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const art = document.querySelector('#recurring-art');
const canvas = document.querySelector('#recurring-canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const state = { visible: false, elapsed: 0, lost: false };

const companion = document.querySelector('#ai-companion');
new IntersectionObserver(([entry]) => companion.classList.toggle('is-visible', entry.isIntersecting)).observe(companion);

function ribbedTexture() {
  const image = document.createElement('canvas');
  image.width = 256; image.height = 512;
  const context = image.getContext('2d');
  const shade = context.createLinearGradient(0, 0, 0, 512);
  shade.addColorStop(0, '#505660'); shade.addColorStop(.2, '#373d46');
  shade.addColorStop(.52, '#262c35'); shade.addColorStop(.8, '#1c222a'); shade.addColorStop(1, '#151a21');
  context.fillStyle = shade; context.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 4) {
    context.fillStyle = '#ffffff2b'; context.fillRect(x, 0, 1, 512);
    context.fillStyle = '#00000066'; context.fillRect(x + 2, 0, 1, 512);
  }
  const texture = new THREE.CanvasTexture(image);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function frameGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-.58, -.58); shape.lineTo(.58, -.58); shape.lineTo(.58, .58); shape.lineTo(-.58, .58); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-.44, -.44); hole.lineTo(-.44, .44); hole.lineTo(.44, .44); hole.lineTo(.44, -.44); hole.closePath();
  shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: .13, steps: 1, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 1 });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

function initialize() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 3.6, -3.6, .1, 50);
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, .045);
    scene.environment = environment.texture;
    room.dispose(); pmrem.dispose();
    const key = new THREE.DirectionalLight(0xf1f7ff, 3);
    key.position.set(-4, 7, 6); scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 2.1);
    fill.position.set(5, 3, 2); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xcab4f0, 1.45);
    rim.position.set(-6, 3, -3); scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x171b24, .85));

    const group = new THREE.Group(); scene.add(group);
    const texture = ribbedTexture();
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const ribs = new THREE.MeshStandardMaterial({ color: 0xc2c7d0, map: texture, metalness: .65, roughness: .34, envMapIntensity: 1 });
    const top = new THREE.MeshStandardMaterial({ color: 0x303640, metalness: .75, roughness: .25, envMapIntensity: 1.1 });
    const bottom = new THREE.MeshBasicMaterial({ color: 0x020203 });
    const capTop = new THREE.MeshPhysicalMaterial({ color: 0x25282e, metalness: .85, roughness: .18, clearcoat: 1, clearcoatRoughness: .12, envMapIntensity: .95 });
    const capSide = new THREE.MeshPhysicalMaterial({ color: 0x15181e, metalness: .75, roughness: .23, clearcoat: 1, envMapIntensity: .9 });
    const outline = new THREE.LineBasicMaterial({ color: 0xb29bd1, transparent: true, opacity: .6 });
    const bodyGeometry = new THREE.BoxGeometry(.98, 1, .98);
    const capGeometry = frameGeometry();
    const capEdges = new THREE.EdgesGeometry(capGeometry, 24);
    const bodyEdges = new THREE.EdgesGeometry(bodyGeometry);
    const bodyOutline = new THREE.LineBasicMaterial({ color: 0x778190, transparent: true, opacity: .32 });
    const frames = [];
    const heights = [.65, 1.55, 2.45, 3.35, 4.25, 5.15];
    heights.forEach((height, index) => {
      const x = -3.45 + index * 1.25;
      const body = new THREE.Mesh(bodyGeometry, [ribs, ribs, top, bottom, ribs, ribs]);
      body.scale.y = height; body.position.set(x, -2.7 + height / 2, 0);
      const edge = new THREE.LineSegments(bodyEdges, bodyOutline);
      edge.scale.y = height; edge.position.copy(body.position);
      const cap = new THREE.Group();
      cap.position.set(x, -2.7 + height + .36, 0);
      cap.add(new THREE.Mesh(capGeometry, [capTop, capSide]), new THREE.LineSegments(capEdges, outline));
      group.add(body, edge, cap);
      frames.push({ cap, baseline: cap.position.y });
    });
    group.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(group);
    const center = bounds.getCenter(new THREE.Vector3());
    camera.position.copy(center).add(new THREE.Vector3(7, 5.2, 10));
    camera.lookAt(center);
    let needsRender = true;

    function resize() {
      if (state.lost) return;
      const width = Math.max(1, art.clientWidth), height = Math.max(1, art.clientHeight);
      const aspect = width / height;
      renderer.setSize(width, height, false);
      camera.left = -3.6 * aspect; camera.right = 3.6 * aspect;
      camera.zoom = 1; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      let maxX = 0, maxY = 0;
      for (const x of [bounds.min.x, bounds.max.x]) for (const y of [bounds.min.y, bounds.max.y + .09]) for (const z of [bounds.min.z, bounds.max.z]) {
        const projected = new THREE.Vector3(x, y, z).project(camera);
        maxX = Math.max(maxX, Math.abs(projected.x)); maxY = Math.max(maxY, Math.abs(projected.y));
      }
      camera.zoom = Math.min(.94 / maxX, .94 / maxY);
      camera.updateProjectionMatrix(); needsRender = true;
    }
    new ResizeObserver(resize).observe(art);
    reducedMotion.addEventListener('change', () => { needsRender = true; });
    resize();
    function draw() {
      frames.forEach((frame, index) => { frame.cap.position.y = frame.baseline + Math.sin(state.elapsed * .7 + index * .65) * .06; });
      renderer.render(scene, camera); needsRender = false;
    }
    draw(); art.classList.add('is-ready');
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); state.lost = true; renderer.setAnimationLoop(null);
      canvas.hidden = true; art.classList.remove('is-ready');
    });
    let previousTime = 0;
    renderer.setAnimationLoop((time) => {
      const delta = Math.min((time - previousTime) / 1000, .05); previousTime = time;
      if (!state.visible || document.hidden || (reducedMotion.matches && !needsRender)) return;
      if (!reducedMotion.matches) state.elapsed += delta;
      draw();
    });
  } catch (error) {
    renderer?.setAnimationLoop(null); renderer?.dispose();
    canvas.hidden = true;
    console.warn('Recurring investing is using its lightweight pillar illustration.', error);
  }
}

let initialized = false;
new IntersectionObserver(([entry]) => {
  state.visible = entry.isIntersecting;
  if (entry.isIntersecting && !initialized) { initialized = true; initialize(); }
}).observe(art);

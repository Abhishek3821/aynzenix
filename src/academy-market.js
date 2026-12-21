import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const visual = document.querySelector('#academy-market-visual');
const canvas = document.querySelector('#academy-market-canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (visual && canvas) {
  let renderer;
  let resize;
  let draw;
  let cleanup;
  let visible = false;
  let initialized = false;
  let lost = false;
  let frame = 0;
  let elapsed = 0;
  let previousTime = 0;
  const pointer = { x: 0, y: 0 };

  function initialize() {
    const theme = window.getComputedStyle(document.documentElement);
    const brand = (name, fallback) => theme.getPropertyValue(name).trim() || fallback;
    const bullishColor = brand('--brand-cyan-ink', '#167a7f');
    const bearishColor = brand('--brand-primary', '#7543d6');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-6, 6, 3, -3, .1, 60);
    camera.position.set(0, 4.2, 13);
    camera.lookAt(0, .2, 0);
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x39304e, 2.3));
    const key = new THREE.DirectionalLight(0xffffff, 3);
    key.position.set(-4, 7, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    key.shadow.camera.left = -7;
    key.shadow.camera.right = 7;
    key.shadow.camera.top = 5;
    key.shadow.camera.bottom = -5;
    key.shadow.normalBias = .025;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd9ffff, 2);
    rim.position.set(5, 3, -3);
    scene.add(rim);
    const chart = new THREE.Group();
    chart.rotation.y = .12;
    scene.add(chart);
    const bullish = new THREE.MeshPhysicalMaterial({ color: bullishColor, metalness: .35, roughness: .26, clearcoat: 1 });
    const bearish = new THREE.MeshPhysicalMaterial({ color: bearishColor, metalness: .18, roughness: .3, clearcoat: 1 });
    const wickMaterial = new THREE.MeshStandardMaterial({ color: 0x78678f, metalness: .45, roughness: .35 });
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0xd8cdee, metalness: .2, roughness: .6 });
    const base = new THREE.Mesh(new RoundedBoxGeometry(10.6, .12, 2.1, 2, .055), baseMaterial);
    base.position.set(0, -1.62, .05);
    base.receiveShadow = true;
    chart.add(base);

    const gridPoints = [];
    for (let x = -5; x <= 5; x += .5) gridPoints.push(x, -1.54, -1, x, -1.54, 1);
    for (let z = -1; z <= 1; z += .5) gridPoints.push(-5.2, -1.54, z, 5.2, -1.54, z);
    const gridGeometry = new THREE.BufferGeometry();
    gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(gridPoints, 3));
    chart.add(new THREE.LineSegments(gridGeometry, new THREE.LineBasicMaterial({ color: 0x7f6b9f, transparent: true, opacity: .22 })));
    const backPoints = [];
    for (let y = -1; y <= 2; y += .75) backPoints.push(-5.2, y, -.85, 5.2, y, -.85);
    const backGeometry = new THREE.BufferGeometry();
    backGeometry.setAttribute('position', new THREE.Float32BufferAttribute(backPoints, 3));
    chart.add(new THREE.LineSegments(backGeometry, new THREE.LineBasicMaterial({ color: 0x8f7eaa, transparent: true, opacity: .16 })));

    const closes = [-.95, -.55, -.2, -.4, .02, .44, .23, -.05, .3, .67, .48, .16, .49, .9, .72, 1.11, 1.43, 1.24, 1.58, 1.93];
    const bodyGeometry = new RoundedBoxGeometry(.27, 1, .3, 2, .035);
    const wickGeometry = new THREE.CylinderGeometry(.014, .014, 1, 6);
    const volumeGeometry = new THREE.BoxGeometry(.27, 1, .23);
    const volumeUp = new THREE.MeshStandardMaterial({ color: bullishColor, transparent: true, opacity: .6, roughness: .7 });
    const volumeDown = new THREE.MeshStandardMaterial({ color: bearishColor, transparent: true, opacity: .65, roughness: .7 });
    const candles = closes.map((close, index) => {
      const open = index ? closes[index - 1] : -1.25;
      const x = -4.75 + index * .5;
      const body = new THREE.Mesh(bodyGeometry, close >= open ? bullish : bearish);
      body.castShadow = true;
      body.position.x = x;
      const wick = new THREE.Mesh(wickGeometry, wickMaterial);
      wick.position.x = x;
      const volume = new THREE.Mesh(volumeGeometry, close >= open ? volumeUp : volumeDown);
      const height = .12 + Math.abs(close - open) * .45;
      volume.scale.y = height;
      volume.position.set(x, -1.53 + height / 2, .67);
      chart.add(body, wick, volume);
      return { body, wick, open, close, x };
    });
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(closes.flatMap((close, index) => [-4.75 + index * .5, close, -.46]), 3));
    const priceLine = new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }));
    chart.add(priceLine);
    const marker = new THREE.Mesh(new THREE.SphereGeometry(.065, 12, 8), new THREE.MeshBasicMaterial({ color: 0xe5ffff }));
    chart.add(marker);

    draw = () => {
      const time = reducedMotion.matches ? 0 : elapsed;
      const targetY = reducedMotion.matches ? .12 : .12 + Math.sin(time * .32) * .035 + pointer.x * .075;
      const targetX = reducedMotion.matches ? 0 : pointer.y * .025;
      chart.rotation.y += (targetY - chart.rotation.y) * .045;
      chart.rotation.x += (targetX - chart.rotation.x) * .045;
      candles.forEach((candle, index) => {
        const variation = index > 15 ? Math.sin(time * .75 + index * .8) * .075 : 0;
        const close = candle.close + variation;
        const high = Math.max(candle.open, close) + .17;
        const low = Math.min(candle.open, close) - .15;
        candle.body.scale.y = Math.max(.065, Math.abs(close - candle.open));
        candle.body.position.y = (candle.open + close) / 2;
        candle.wick.scale.y = high - low;
        candle.wick.position.y = (high + low) / 2;
        lineGeometry.attributes.position.setY(index, close);
      });
      lineGeometry.attributes.position.needsUpdate = true;
      marker.position.set(candles.at(-1).x, lineGeometry.attributes.position.getY(candles.length - 1), -.46);
      renderer.render(scene, camera);
    };
    resize = () => {
      const width = visual.clientWidth;
      const height = visual.clientHeight;
      if (!width || !height || lost) return;
      renderer.setSize(width, height, false);
      // Fit the entire trading scene at every card width, including mobile.
      const aspect = width / height;
      chart.scale.x = Math.max(1, Math.min(1.45, aspect / 2.6));
      const halfHeight = Math.max(2.55, 6.15 / aspect);
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(visual);
    cleanup = () => {
      observer.disconnect();
      const geometries = new Set();
      const materials = new Set();
      scene.traverse(object => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.material) materials.add(object.material);
      });
      geometries.forEach(geometry => geometry.dispose());
      materials.forEach(material => material.dispose());
      environment.dispose();
      renderer.dispose();
    };
    initialized = true;
    resize();
    visual.classList.add('is-ready');
  }

  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || lost || reducedMotion.matches) return;
    elapsed += previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
    previousTime = time;
    draw();
    frame = window.requestAnimationFrame(tick);
  }
  function update() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    if (!visible || document.hidden || lost) return;
    if (!initialized) {
      try { initialize(); }
      catch { renderer?.dispose(); lost = true; visual.classList.remove('is-ready'); return; }
    }
    draw();
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { rootMargin: '80px' }).observe(visual);
  visual.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const bounds = visual.getBoundingClientRect();
    pointer.x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    pointer.y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
  }, { passive: true });
  visual.addEventListener('pointerleave', () => { pointer.x = 0; pointer.y = 0; });
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    visual.classList.remove('is-ready');
    window.cancelAnimationFrame(frame);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false;
    resize?.();
    visual.classList.add('is-ready');
    update();
  });
  window.addEventListener('pagehide', event => {
    window.cancelAnimationFrame(frame);
    if (!event.persisted) cleanup?.();
  });
}

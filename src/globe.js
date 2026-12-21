import * as THREE from 'three';

const canvas = document.querySelector('#globe-canvas');
const holder = canvas.parentElement;
const heroSection = document.querySelector('.hero');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;

reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; });

async function createGlobe() {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 30);
  camera.position.set(0, 0, 3.35);
  const loader = new THREE.TextureLoader();
  const [day, night] = await Promise.all([
    loader.loadAsync('/images/earth-day.jpg'),
    loader.loadAsync('/images/earth-night.png'),
  ]);
  day.anisotropy = night.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const earth = new THREE.Group();
  earth.rotation.set(0.06, 0.32, -0.16);
  scene.add(earth);
  const sphere = new THREE.SphereGeometry(1, 96, 64);
  const vertex = `varying vec2 vUv; varying vec3 vNormal;
    void main() { vUv = uv; vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const surface = new THREE.ShaderMaterial({
    uniforms: { dayMap: { value: day }, nightMap: { value: night } },
    vertexShader: vertex,
    fragmentShader: `uniform sampler2D dayMap; uniform sampler2D nightMap;
      varying vec2 vUv; varying vec3 vNormal;
      void main() {
        vec3 d = texture2D(dayMap, vUv).rgb;
        vec3 n = texture2D(nightMap, vUv).rgb;
        float land = smoothstep(-0.025, 0.10, max(d.r, d.g * 0.87) - d.b * 0.95);
        float detail = dot(d, vec3(0.3, 0.5, 0.2));
        vec3 normal = normalize(vNormal);
        float light = max(dot(normal, normalize(vec3(-0.8, 0.85, 1.0))), 0.0);
        vec3 ocean = vec3(0.018, 0.017, 0.052);
        vec3 continent = mix(vec3(0.22, 0.10, 0.42), vec3(0.06, 0.27, 0.29), smoothstep(-0.4, 0.7, normal.x)) * (0.36 + detail * 0.75);
        vec3 color = mix(ocean, continent, land) * (0.25 + light * 1.25);
        float cities = pow(max(n.r, max(n.g, n.b)), 0.8);
        vec3 cityColor = mix(vec3(0.65, 0.38, 1.0), vec3(0.16, 0.87, 0.81), smoothstep(-0.5, 0.65, normal.x));
        color += cityColor * cities * 1.35;
        float rim = pow(1.0 - max(normal.z, 0.0), 3.0);
        float upperGlow = max(dot(normal, normalize(vec3(-0.7, 0.8, 0.3))), 0.0);
        color += mix(vec3(0.63, 0.35, 1.0), vec3(0.20, 0.88, 0.84), smoothstep(-0.5, 0.8, normal.x)) * rim * (0.3 + upperGlow) * 1.1;
        gl_FragColor = vec4(color, 1.0);
      }`,
  });
  earth.add(new THREE.Mesh(sphere, surface));

  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.028, 80, 48), new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: `varying vec3 vNormal; void main() {
      vec3 n = normalize(vNormal);
      float rim = pow(1.0 - abs(n.z), 3.8);
      float light = max(dot(n, normalize(vec3(-0.6, 0.8, 0.2))), 0.12);
      vec3 tint = mix(vec3(0.66, 0.40, 1.0), vec3(0.16, 0.90, 0.86), smoothstep(-0.5, 0.8, n.x));
      gl_FragColor = vec4(tint, rim * (0.25 + light) * 0.72);
    }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide,
  }));
  scene.add(atmosphere);

  // Use the Earth map itself to place data points along real land masses.
  const sampler = document.createElement('canvas');
  sampler.width = 1024; sampler.height = 512;
  const context = sampler.getContext('2d', { willReadFrequently: true });
  context.drawImage(day.image, 0, 0, 1024, 512);
  const pixels = context.getImageData(0, 0, 1024, 512).data;
  let seed = 281;
  function random() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  const positions = [], colors = [], sizes = [];
  const pointCount = 68000;
  for (let i = 0; i < pointCount; i++) {
    const y = 1 - 2 * (i + 0.5) / pointCount;
    const phi = i * Math.PI * (3 - Math.sqrt(5));
    const u = ((phi / (Math.PI * 2)) % 1 + 1) % 1;
    const v = 1 - Math.acos(y) / Math.PI;
    const index = (Math.min(511, Math.floor((1 - v) * 512)) * 1024 + Math.min(1023, Math.floor(u * 1024))) * 4;
    const r = pixels[index], g = pixels[index + 1], b = pixels[index + 2];
    if (Math.max(r, g * 0.87) < b * 0.96 + 2 || y < -0.88) continue;
    const radius = Math.sqrt(1 - y * y);
    positions.push(-Math.cos(u * Math.PI * 2) * radius * 1.003, y * 1.003, Math.sin(u * Math.PI * 2) * radius * 1.003);
    const bright = 0.35 + random() * 0.65;
    const blend = random();
    colors.push(bright * (0.35 + blend * 0.38), bright * (0.90 - blend * 0.46), bright);
    sizes.push(0.55 + random() * 1.05);
  }
  const dots = new THREE.BufferGeometry();
  dots.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  dots.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  dots.setAttribute('pointSize', new THREE.Float32BufferAttribute(sizes, 1));
  earth.add(new THREE.Points(dots, new THREE.ShaderMaterial({
    vertexColors: true, transparent: true, depthWrite: false,
    uniforms: { pixelRatio: { value: renderer.getPixelRatio() } },
    vertexShader: `attribute float pointSize; uniform float pixelRatio; varying vec3 vColor;
      void main() { vColor = color; vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = pointSize * pixelRatio * (2.5 / -mv.z);
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec3 vColor; void main() {
      float a = 1.0 - smoothstep(0.15, 0.5, length(gl_PointCoord - 0.5));
      gl_FragColor = vec4(vColor, a * 0.85); }`,
  })));

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 64;
  const glowContext = glowCanvas.getContext('2d');
  const glow = glowContext.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, '#f1ffff'); glow.addColorStop(0.12, '#c3bbff');
  glow.addColorStop(0.3, '#8a79f7aa'); glow.addColorStop(1, '#6848d700');
  glowContext.fillStyle = glow; glowContext.fillRect(0, 0, 64, 64);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  const cityMaterial = new THREE.SpriteMaterial({ map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const cities = [[40.7, -74], [34, -118], [19.4, -99.1], [-23.5, -46.6], [51.5, -0.1], [48.9, 2.3], [25.2, 55.3], [28.6, 77.2], [19, 72.8], [1.35, 103.8], [35.7, 139.7], [-33.9, 151.2], [6.5, 3.4]];
  for (const [latitude, longitude] of cities) {
    const lat = THREE.MathUtils.degToRad(latitude), lon = THREE.MathUtils.degToRad(longitude + 180);
    const city = new THREE.Sprite(cityMaterial);
    city.position.set(-Math.cos(lon) * Math.cos(lat), Math.sin(lat), Math.sin(lon) * Math.cos(lat)).multiplyScalar(1.012);
    city.scale.setScalar(0.065);
    earth.add(city);
  }

  // Elevated routes link financial hubs, with small moving pulses along each route.
  function cityPosition(latitude, longitude) {
    const lat = THREE.MathUtils.degToRad(latitude);
    const lon = THREE.MathUtils.degToRad(longitude + 180);
    return new THREE.Vector3(-Math.cos(lon) * Math.cos(lat), Math.sin(lat), Math.sin(lon) * Math.cos(lat));
  }
  const routes = [
    [[40.7, -74], [51.5, -0.1]], [[51.5, -0.1], [25.2, 55.3]],
    [[25.2, 55.3], [19, 72.8]], [[19, 72.8], [1.35, 103.8]],
    [[1.35, 103.8], [35.7, 139.7]], [[40.7, -74], [-23.5, -46.6]],
    [[51.5, -0.1], [1.35, 103.8]], [[35.7, 139.7], [-33.9, 151.2]],
  ];
  const routePulses = [];
  const pulseMaterial = new THREE.SpriteMaterial({ map: glowTexture, color: 0x9cfff1, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  routes.forEach(([from, to], index) => {
    const start = cityPosition(...from), end = cityPosition(...to);
    const points = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      points.push(start.clone().lerp(end, t).normalize().multiplyScalar(1.012 + Math.sin(t * Math.PI) * 0.18));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const route = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(72)), new THREE.LineBasicMaterial({ color: index % 2 ? 0xb38af2 : 0x57e5d5, transparent: true, opacity: 0.48, depthWrite: false }));
    earth.add(route);
    const pulse = new THREE.Sprite(pulseMaterial);
    pulse.scale.setScalar(0.035);
    pulse.position.copy(curve.getPoint(0));
    earth.add(pulse);
    routePulses.push({ pulse, curve, progress: index / routes.length });
  });

  const orbit = new THREE.Group();
  orbit.rotation.set(0.35, 0.2, -0.35);
  scene.add(orbit);
  const sparks = [];
  for (let i = 0; i < 180; i++) {
    const angle = random() * Math.PI * 2;
    const radius = 1.06 + random() * 0.20;
    sparks.push(Math.cos(angle) * radius, (random() - 0.5) * 0.28, Math.sin(angle) * radius);
  }
  const sparkGeometry = new THREE.BufferGeometry();
  sparkGeometry.setAttribute('position', new THREE.Float32BufferAttribute(sparks, 3));
  orbit.add(new THREE.Points(sparkGeometry, new THREE.PointsMaterial({ size: 0.020, color: 0x89ddd8, map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8 })));

  // Faint orbital paths make the depth visible without covering the continents.
  for (let i = 0; i < 2; i++) {
    const points = [];
    for (let j = 0; j <= 180; j++) {
      const a = j / 180 * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(a) * (1.14 + i * 0.1), 0, Math.sin(a) * (1.14 + i * 0.1)));
    }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: i ? 0xa67fe0 : 0x63d4ce, transparent: true, opacity: 0.16, depthWrite: false }));
    line.rotation.z = i * 0.5;
    orbit.add(line);
  }

  let visible = true, dragging = false, lastX = 0, lastTime = 0;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(holder);
  new ResizeObserver(() => {
    const width = holder.clientWidth, height = holder.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }).observe(holder);
  canvas.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true; lastX = event.clientX; canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    earth.rotation.y += (event.clientX - lastX) * 0.006;
    lastX = event.clientX;
  });
  const release = () => { dragging = false; };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('lostpointercapture', release);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault(); renderer.setAnimationLoop(null);
    holder.classList.remove('is-ready');
  });
  renderer.setAnimationLoop((time) => {
    const delta = Math.min((time - lastTime) / 1000, 0.05); lastTime = time;
    if (!visible || document.hidden || heroSection?.inert) return;
    if (!paused && !dragging) {
      earth.rotation.y += delta * 0.06; orbit.rotation.y += delta * 0.025;
      routePulses.forEach((route) => {
        route.progress = (route.progress + delta * 0.11) % 1;

        route.pulse.position.copy(route.curve.getPoint(route.progress));
      });
    }
    renderer.render(scene, camera);
    holder.classList.add('is-ready');
  });
}

createGlobe().catch((error) => {
  console.warn('Globe preview is using its static fallback.', error);
  canvas.hidden = true;
 
});

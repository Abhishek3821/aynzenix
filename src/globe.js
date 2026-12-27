import * as THREE from 'three';

const canvas = document.querySelector('#globe-canvas');
const holder = canvas.parentElement;
const heroSection = document.querySelector('.hero');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;

reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; });

async function createGlobe() {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 30);
  camera.position.set(0, 0, 3.35);
  const loader = new THREE.TextureLoader();
  const [day, night] = await Promise.all([
    loader.loadAsync('/images/earth-day-4k.jpg'),
    loader.loadAsync('/images/earth-night-4k.jpg'),
  ]);
  day.anisotropy = night.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());

  const earth = new THREE.Group();
  // Open on Europe, Africa and Asia instead of the empty Pacific.
  earth.rotation.set(0.22, -2.36, -0.16);
  scene.add(earth);
  const sphere = new THREE.SphereGeometry(1, 128, 96);
  const vertex = `varying vec2 vUv; varying vec3 vNormal; varying vec3 vView;
    void main() { vUv = uv; vNormal = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position, 1.0); vView = -mv.xyz;
      gl_Position = projectionMatrix * mv; }`;
  const surface = new THREE.ShaderMaterial({
    uniforms: { dayMap: { value: day }, nightMap: { value: night } },
    vertexShader: vertex,
    fragmentShader: `uniform sampler2D dayMap; uniform sampler2D nightMap;
      varying vec2 vUv; varying vec3 vNormal; varying vec3 vView;
      float height(vec2 uv) { return dot(texture2D(dayMap, uv).rgb, vec3(0.3, 0.5, 0.2)); }
      void main() {
        vec3 d = texture2D(dayMap, vUv).rgb;
        vec3 n = texture2D(nightMap, vUv).rgb;
        vec3 normal = normalize(vNormal);
        vec3 view = normalize(vView);
        vec3 sun = normalize(vec3(-0.55, 0.65, 0.9));
        float light = max(dot(normal, sun), 0.0);
        float side = smoothstep(-0.65, 0.7, normal.x);

        // Water is the only surface where blue clearly dominates, so snow stays land.
        float land = 1.0 - smoothstep(0.06, 0.16, d.b - max(d.r, d.g * 0.87));
        // Emboss the terrain from the north-west so mountains and deserts stay crisp.
        vec2 texel = vec2(-1.0, 1.0) / vec2(4096.0, 2048.0);
        float relief = clamp((height(vUv - texel) - height(vUv + texel)) * -1.6, -0.35, 0.35);
        float detail = dot(d, vec3(0.3, 0.5, 0.2));

        vec3 tint = mix(vec3(0.55, 0.27, 1.0), vec3(0.10, 0.80, 0.82), side);
        vec3 continent = tint * (0.16 + pow(detail, 1.25) * 1.05 + relief * land);
        vec3 ocean = mix(vec3(0.030, 0.018, 0.075), vec3(0.008, 0.042, 0.065), side);
        vec3 color = mix(ocean, continent, land) * (0.30 + light * 1.05);
        float gloss = pow(max(dot(normal, normalize(sun + view)), 0.0), 26.0);
        color += mix(vec3(0.42, 0.30, 0.85), vec3(0.25, 0.60, 0.80), side) * gloss * (1.0 - land) * 0.26;

        // The night map has a blue base tone; keep only the warm city lights.
        float cities = smoothstep(0.10, 0.75, n.r - n.b * 0.35);
        color += mix(vec3(0.88, 0.78, 1.0), vec3(0.72, 1.0, 0.97), side) * cities * 1.15;

        float rim = pow(1.0 - max(dot(normal, view), 0.0), 3.6);
        color += mix(vec3(0.62, 0.36, 1.0), vec3(0.18, 0.86, 0.86), side) * rim * (0.35 + light * 0.75);
        gl_FragColor = vec4(color, 1.0);
      }`,
  });
  earth.add(new THREE.Mesh(sphere, surface));

  // A halo that is brightest at the horizon and fades to nothing at its outer edge.
  const haloRadius = 1.1;
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(haloRadius, 96, 64), new THREE.ShaderMaterial({
    uniforms: { horizon: { value: Math.sqrt(1 - 1 / haloRadius ** 2) } },
    vertexShader: vertex,
    fragmentShader: `uniform float horizon; varying vec3 vNormal; varying vec3 vView; void main() {
      vec3 n = normalize(vNormal);
      float glow = pow(clamp(abs(dot(n, normalize(vView))) / horizon, 0.0, 1.0), 3.2);
      float light = 0.4 + 0.6 * max(dot(n, normalize(vec3(-0.6, 0.75, 0.0))), 0.0);
      vec3 tint = mix(vec3(0.56, 0.32, 1.0), vec3(0.14, 0.80, 0.82), smoothstep(-0.6, 0.7, n.x));
      gl_FragColor = vec4(tint, glow * light * 0.62);
    }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
  }));
  scene.add(atmosphere);

  let seed = 281;
  function random() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 128;
  const glowContext = glowCanvas.getContext('2d');
  const glow = glowContext.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, '#f1ffff'); glow.addColorStop(0.12, '#c3bbff');
  glow.addColorStop(0.3, '#8a79f7aa'); glow.addColorStop(1, '#6848d700');
  glowContext.fillStyle = glow; glowContext.fillRect(0, 0, 128, 128);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  const cityMaterial = new THREE.SpriteMaterial({ map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const cities = [[40.7, -74], [34, -118], [19.4, -99.1], [-23.5, -46.6], [51.5, -0.1], [48.9, 2.3], [25.2, 55.3], [28.6, 77.2], [19, 72.8], [1.35, 103.8], [35.7, 139.7], [-33.9, 151.2], [6.5, 3.4]];
  for (const [latitude, longitude] of cities) {
    const lat = THREE.MathUtils.degToRad(latitude), lon = THREE.MathUtils.degToRad(longitude + 180);
    const city = new THREE.Sprite(cityMaterial);
    city.position.set(-Math.cos(lon) * Math.cos(lat), Math.sin(lat), Math.sin(lon) * Math.cos(lat)).multiplyScalar(1.012);
    city.scale.setScalar(0.055);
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
    const route = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(72)), new THREE.LineBasicMaterial({ color: index % 2 ? 0xb38af2 : 0x57e5d5, transparent: true, opacity: 0.7, depthWrite: false }));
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

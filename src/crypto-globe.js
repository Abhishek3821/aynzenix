import * as THREE from 'three';

const holder = document.querySelector('#cb-globe-visual');
const canvas = document.querySelector('#cb-globe-canvas');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (holder && canvas) {
  let renderer, draw, resize, cleanup, initializing;
  let visible = false, lost = false, destroyed = false, frame = 0, last = 0, elapsed = 0;

  async function initialize() {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0, 0);
    const map = await new THREE.TextureLoader().loadAsync('/images/earth-day.jpg');
    if (destroyed) { map.dispose(); renderer.dispose(); return; }
    const sampler = document.createElement('canvas');
    sampler.width = 1024; sampler.height = 512;
    const ctx = sampler.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Earth map unavailable');
    ctx.drawImage(map.image, 0, 0, 1024, 512);
    const pixels = ctx.getImageData(0, 0, 1024, 512).data;
    map.dispose();
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, .1, 50);
    camera.position.set(0, 0, 15);
    const globe = new THREE.Group();
    scene.add(globe);
    const earth = new THREE.Group();
    earth.rotation.set(.12, -1.5, -.12);
    globe.add(earth);
    const sphereGeometry = new THREE.SphereGeometry(3.35, 96, 64);
    const vertex = `varying vec3 n; varying vec3 p; void main(){n=normalize(normalMatrix*normal);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;
    const sphere = new THREE.Mesh(sphereGeometry, new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: `varying vec3 n; varying vec3 p; void main(){float rim=pow(1.0-max(n.z,0.0),3.8);float upper=smoothstep(-2.0,2.7,p.y);vec3 color=vec3(.018,.011,.035)+vec3(.24,.045,.49)*rim*(.6+upper*.9);gl_FragColor=vec4(color,1.0);}`,
    }));
    earth.add(sphere);
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(3.41, 80, 64), new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: `varying vec3 n; varying vec3 p; void main(){float rim=pow(1.0-abs(n.z),4.0);float upper=smoothstep(-2.0,2.8,p.y);gl_FragColor=vec4(vec3(.57,.18,1.0),rim*(.6+upper*.55));}`,
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    globe.add(atmosphere);

    const positions = [], strengths = [];
    const count = 58000;
    for (let i = 0; i < count; i++) {
      const y = 1 - 2 * (i + .5) / count;
      const phi = i * Math.PI * (3 - Math.sqrt(5));
      const u = ((phi / (Math.PI * 2)) % 1 + 1) % 1;
      const v = 1 - Math.acos(y) / Math.PI;
      const offset = (Math.min(511, Math.floor((1 - v) * 512)) * 1024 + Math.min(1023, Math.floor(u * 1024))) * 4;
      const r = pixels[offset], g = pixels[offset + 1], b = pixels[offset + 2];
      if (Math.max(r, g * .87) < b * .96 + 2 || y < -.88) continue;
      const radius = Math.sqrt(1 - y * y);
      positions.push(-Math.cos(u * Math.PI * 2) * radius * 3.365, y * 3.365, Math.sin(u * Math.PI * 2) * radius * 3.365);
      strengths.push(.55 + .45 * Math.abs(Math.sin(i * 1.37)));
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('strength', new THREE.Float32BufferAttribute(strengths, 1));
    const pointsMaterial = new THREE.ShaderMaterial({
      uniforms: { pointScale: { value: 2 } },
      vertexShader: `attribute float strength;uniform float pointScale;varying float s;void main(){s=strength;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_PointSize=pointScale*(.7+strength*.5);}`,
      fragmentShader: `varying float s;void main(){float d=length(gl_PointCoord-.5);float a=1.0-smoothstep(.24,.5,d);if(a<.02)discard;gl_FragColor=vec4(mix(vec3(.48,.22,.85),vec3(.84,.65,1.),s),a*.95);}`,
      transparent: true, depthWrite: false,
    });
    earth.add(new THREE.Points(geometry, pointsMaterial));

    const glowArt = document.createElement('canvas');
    glowArt.width = glowArt.height = 64;
    const glowContext = glowArt.getContext('2d');
    const gradient = glowContext.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, '#ffffff'); gradient.addColorStop(.12, '#efcaff'); gradient.addColorStop(.3, '#bc65ff9c'); gradient.addColorStop(1, '#8e36ff00');
    glowContext.fillStyle = gradient; glowContext.fillRect(0, 0, 64, 64);
    const glowTexture = new THREE.CanvasTexture(glowArt);
    const lights = [];
    for (const [latitude, longitude] of [[51,0],[40,-74],[1,104],[35,139],[-33,151],[25,55]]) {
      const lat = latitude * Math.PI / 180, lon = longitude * Math.PI / 180;
      const light = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: 0xd497ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      light.position.set(3.39 * Math.cos(lat) * Math.cos(lon), 3.39 * Math.sin(lat), -3.39 * Math.cos(lat) * Math.sin(lon));
      light.scale.setScalar(.32); earth.add(light); lights.push(light);
    }
    const tracks = [];
    for (let i = 0; i < 2; i++) {
      const orbit = new THREE.Group();
      orbit.rotation.set(.28 + i * .55, .18, -.22 + i * .35);
      const path = new THREE.EllipseCurve(0, 0, 3.62 + i * .08, 3.62 + i * .08, 0, Math.PI * 2, false, 0);
      const orbitPoints = path.getPoints(200).map(p => new THREE.Vector3(p.x, 0, p.y));
      orbit.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(orbitPoints), new THREE.LineBasicMaterial({ color: 0xad78e0, transparent: true, opacity: .23 })));
      const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      marker.scale.setScalar(.33); orbit.add(marker);
      const trail = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 40 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: 0xe1baff, transparent: true, opacity: .8 }));
      orbit.add(trail); globe.add(orbit); tracks.push({ marker, trail, radius: 3.62 + i * .08, phase: i * Math.PI });
    }
    draw = () => {
      const t = motion.matches ? 0 : elapsed;
      earth.rotation.y = -1.5 + t * .075;
      lights.forEach((light, index) => light.material.opacity = .68 + .22 * Math.sin(t * 1.2 + index));
      tracks.forEach((track, index) => {
        const angle = t * (.22 + index * .035) + track.phase;
        track.marker.position.set(Math.cos(angle) * track.radius, 0, Math.sin(angle) * track.radius);
        const attr = track.trail.geometry.attributes.position;
        for (let i = 0; i < attr.count; i++) {
          const a = angle - (1 - i / (attr.count - 1)) * .5;
          attr.setXYZ(i, Math.cos(a) * track.radius, 0, Math.sin(a) * track.radius);
        }
        attr.needsUpdate = true;
      });
      renderer.render(scene, camera);
    };
    resize = () => {
      if (lost || destroyed) return;
      const width = holder.clientWidth, height = holder.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      const aspect = width / height;
      const halfWidth = width < 768 ? 3.7 : 4;
      const halfHeight = halfWidth / aspect;
      camera.left = -halfWidth; camera.right = halfWidth; camera.top = halfHeight; camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      globe.position.y = halfHeight - 3.35 - (width < 768 ? halfHeight * .6 : .38);
      pointsMaterial.uniforms.pointScale.value = Math.min(3.8, Math.max(1.4, width / 470)) * renderer.getPixelRatio();
      draw();
    };
    const observer = new ResizeObserver(resize); observer.observe(holder);
    cleanup = () => {
      observer.disconnect(); const geometries = new Set(), materials = new Set();
      scene.traverse(object => { if (object.geometry) geometries.add(object.geometry); if (object.material) materials.add(object.material); });
      geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); glowTexture.dispose(); renderer.dispose();
    };
    resize(); holder.classList.add('is-ready');
  }
  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || lost || destroyed || motion.matches) return;
    elapsed += last ? Math.min((time - last) / 1000, .05) : 0; last = time;
    draw(); frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame); frame = 0; last = 0;
    if (!visible || document.hidden || lost || destroyed) return;
    if (!draw) {
      if (!initializing) initializing = initialize().then(update).catch(() => { lost = true; renderer?.dispose(); holder.classList.remove('is-ready'); });
      return;
    }
    draw(); if (!motion.matches) frame = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(holder);
  document.addEventListener('visibilitychange', update); motion.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); lost = true; cancelAnimationFrame(frame); holder.classList.remove('is-ready'); });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; resize?.(); if (draw) holder.classList.add('is-ready'); update(); });
  window.addEventListener('pagehide', event => { cancelAnimationFrame(frame); if (!event.persisted) { destroyed = true; cleanup?.(); } });
}

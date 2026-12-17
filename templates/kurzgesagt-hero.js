/**
 * infographics-explainer — Reusable Deterministic Three.js Kurzgesagt Hero Layer
 * Requires local three.module.min.js passed in as `THREE`.
 */
export function createKurzgesagtHero(THREE, canvas, opts = {}) {
  const width = opts.width || 1920;
  const height = opts.height || 1080;
  const duration = opts.duration || 12.0;
  const primary = opts.primary || '#1ee3ff';
  const secondary = opts.secondary || '#ff2a85';
  const tertiary = opts.tertiary || '#ff9d00';

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#07060d');
  scene.fog = new THREE.FogExp2('#07060d', 0.022);

  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 200);
  scene.add(new THREE.AmbientLight('#1d2754', 1.45));
  const dirLight = new THREE.DirectionalLight('#b9e8ff', 1.8);
  dirLight.position.set(-10, 22, 12);
  scene.add(dirLight);

  const coreLight = new THREE.PointLight(secondary, 24, 28, 1.5);
  coreLight.position.set(0, 4.2, 0);
  scene.add(coreLight);

  const cyanLight = new THREE.PointLight(primary, 15, 25, 1.5);
  cyanLight.position.set(-6, 3.5, 6);
  scene.add(cyanLight);

  const amberLight = new THREE.PointLight(tertiary, 13, 24, 1.5);
  amberLight.position.set(6, 3.0, -5);
  scene.add(amberLight);

  function makeGlowTex(inner, mid, outer) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 124);
    g.addColorStop(0, inner); g.addColorStop(0.35, mid); g.addColorStop(1, outer);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(72, 72),
    new THREE.MeshStandardMaterial({ color: '#0a0d1c', roughness: 0.72, metalness: 0.25 })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const ringGroup = new THREE.Group();
  [3.6, 5.8, 8.2, 10.8].forEach((r, idx) => {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(r - 0.07, r + 0.07, 6),
      new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? primary : secondary,
        transparent: true, opacity: 0.58 - idx * 0.08, side: THREE.DoubleSide
      })
    );
    m.rotation.x = -Math.PI / 2; m.position.y = 0.03;
    ringGroup.add(m);
  });
  scene.add(ringGroup);

  const coreFloorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(15, 15),
    new THREE.MeshBasicMaterial({
      map: makeGlowTex('rgba(255,42,133,0.78)', 'rgba(123,47,255,0.28)', 'rgba(0,0,0,0)'),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
    })
  );
  coreFloorGlow.rotation.x = -Math.PI / 2; coreFloorGlow.position.y = 0.04;
  scene.add(coreFloorGlow);

  const coreGroup = new THREE.Group();
  const baseHex = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.5, 0.7, 6), new THREE.MeshStandardMaterial({ color: '#1b1d3a', roughness: 0.4, metalness: 0.3 }));
  baseHex.position.y = 0.35; coreGroup.add(baseHex);
  const towerHex = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.75, 4.4, 6), new THREE.MeshStandardMaterial({ color: '#4c1d6e', emissive: secondary, emissiveIntensity: 0.7, roughness: 0.3, metalness: 0.2 }));
  towerHex.position.y = 2.6; coreGroup.add(towerHex);
  const capRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.08, 12, 6), new THREE.MeshBasicMaterial({ color: primary }));
  capRing.rotation.x = Math.PI / 2; capRing.position.y = 4.82; coreGroup.add(capRing);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 24), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  orb.position.y = 5.9; coreGroup.add(orb);
  const orbHalo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTex('rgba(255,255,255,0.95)', 'rgba(30,227,255,0.58)', 'rgba(255,42,133,0)'),
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
  }));
  orbHalo.scale.set(7.5, 7.5, 1); orbHalo.position.y = 5.9; coreGroup.add(orbHalo);
  scene.add(coreGroup);

  const pulses = [];
  const pulseGeo = new THREE.BoxGeometry(0.34, 0.15, 0.78);
  const conduitMatC = new THREE.MeshBasicMaterial({ color: primary, transparent: true, opacity: 0.34 });
  const conduitMatM = new THREE.MeshBasicMaterial({ color: secondary, transparent: true, opacity: 0.34 });
  const layout = [
    [-6, -4, 2.2, primary], [-6, 0, 3.0, secondary], [-6, 4, 2.5, primary],
    [-3, -6, 2.8, tertiary], [0, -6, 3.4, primary], [3, -6, 2.4, secondary],
    [6, -4, 2.7, tertiary], [6, 0, 3.2, primary], [6, 4, 2.3, secondary],
    [-3, 6, 2.9, secondary], [0, 6, 2.1, tertiary], [3, 6, 3.1, primary],
    [-9.5, -2.5, 1.9, primary], [-9.5, 3.0, 2.4, '#7b2fff'],
    [9.5, -3.0, 2.2, secondary], [9.5, 2.5, 2.6, tertiary],
    [-4.5, -9.5, 2.0, primary], [4.5, -9.5, 2.5, tertiary],
    [-4.5, 9.5, 2.3, secondary], [4.5, 9.5, 1.8, primary],
  ];
  layout.forEach(([tx, tz, th, accent], idx) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, th, 1.35), new THREE.MeshStandardMaterial({ color: '#131b36', roughness: 0.45, metalness: 0.25 }));
    body.position.y = th / 2; g.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.39, 0.14, 1.39), new THREE.MeshBasicMaterial({ color: accent }));
    top.position.y = th + 0.05; g.add(top);
    for (let s = 0; s < 3; s++) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 1.38), new THREE.MeshBasicMaterial({ color: accent }));
      led.position.y = th * (0.28 + s * 0.24); g.add(led);
    }
    g.position.set(tx, 0, tz); scene.add(g);
    const dist = Math.hypot(tx, tz); const angle = Math.atan2(tx, tz);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, dist), idx % 2 === 0 ? conduitMatC : conduitMatM);
    bar.position.set(tx / 2, 0.05, tz / 2); bar.rotation.y = angle; scene.add(bar);
    for (let p = 0; p < 2; p++) {
      const pm = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: accent }));
      pm.rotation.y = angle; scene.add(pm);
      pulses.push({ mesh: pm, tx, tz, offset: (idx * 0.19 + p * 0.5) % 1.0, speed: 0.48 + (idx % 3) * 0.12 });
    }
  });

  const pCount = 120;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const a = (i * 137.5) * Math.PI / 180; const r = 3 + (i % 14) * 1.1;
    pPos[i * 3] = Math.cos(a) * r; pPos[i * 3 + 1] = 0.6 + (i % 9) * 1.1; pPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: '#b9f2ff', size: 0.17, transparent: true, opacity: 0.78 }));
  scene.add(particles);

  function renderAt(tSec) {
    const u = Math.min(1, Math.max(0, tSec / duration));
    const ease = 1 - Math.pow(1 - u, 2.2);
    const angle = 0.74 + ease * 0.34;
    const radius = 24.5 - ease * 6.8;
    const camY = 14.5 - ease * 2.8;
    camera.position.set(Math.cos(angle) * radius, camY, Math.sin(angle) * radius);
    camera.lookAt(0, 2.1 + ease * 0.5, 0);
    const pulse = 0.5 + 0.5 * Math.sin(tSec * 3.4);
    orb.position.y = 5.9 + Math.sin(tSec * 2.2) * 0.32; orbHalo.position.y = orb.position.y;
    const hs = 6.8 + pulse * 1.9; orbHalo.scale.set(hs, hs, 1);
    coreLight.intensity = 18 + pulse * 10; ringGroup.rotation.y = tSec * 0.14; particles.rotation.y = -tSec * 0.06;
    for (const p of pulses) {
      const prog = (p.offset + tSec * p.speed) % 1.0;
      const f = 1.0 - prog; p.mesh.position.set(p.tx * f, 0.14, p.tz * f);
    }
    renderer.render(scene, camera);
  }
  renderAt(0);
  return { renderAt };
}

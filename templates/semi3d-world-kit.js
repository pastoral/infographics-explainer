/**
 * infographics-explainer V2 — Semi-3D Staged World Engine (Three.js + HyperFrames)
 * Inspired by cartoon-3d-short's sets.ts / cast.ts / shots.ts architecture, adapted for
 * 1920x1080 @ 30fps lineless editorial (ink: 0, crisp 2-tone cel shading, real cast shadows)
 * + Kurzgesagt luminous hero shots.
 */

export function makeTwoToneGrad(THREE) {
  const data = new Uint8Array([175, 175, 175, 255, 255, 255, 255, 255]);
  const tex = new THREE.DataTexture(data, 2, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

export function createSemi3DWorld(THREE, canvas, opts = {}) {
  const W = opts.width || 1920;
  const H = opts.height || 1080;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false);
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);
  const gradMap = makeTwoToneGrad(THREE);

  const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
  const flat = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });

  // Reusable box helper with automatic shadows
  function box(parent, w, h, d, color, x, y, z, rotY = 0, cast = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(color));
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // Lighting rig (switches cleanly between bright editorial daylight and dark Kurzgesagt void)
  const amb = new THREE.AmbientLight('#ffffff', 0.85);
  const key = new THREE.DirectionalLight('#fff6e8', 1.35);
  key.position.set(8, 14, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 45;
  key.shadow.camera.left = -16; key.shadow.camera.right = 16;
  key.shadow.camera.top = 12; key.shadow.camera.bottom = -12;
  key.shadow.bias = -0.001;
  const fill = new THREE.DirectionalLight('#b9dcf2', 0.5);
  fill.position.set(-9, 7, 5);
  scene.add(amb, key, fill);

  const sets = {};
  const setNames = ['office_home', 'suburban_street', 'bank_vault', 'press_podium', 'hospital_room', 'capitol_hall', 'kurzgesagt_hero'];
  setNames.forEach((n) => {
    const g = new THREE.Group();
    g.visible = false;
    scene.add(g);
    sets[n] = g;
  });

  // ==================== SET 1: OFFICE_HOME (Sunlit 3D Editorial Room) ====================
  {
    const g = sets.office_home;
    // Floor & walls
    box(g, 24, 0.2, 16, '#e6c89e', 0, -0.1, 0, 0, false);
    box(g, 24, 10, 0.3, '#f0eeed', 0, 5, -5.5, 0, false);
    box(g, 0.3, 10, 16, '#e4dfd9', -9, 5, 0, 0, false);
    // Baseboard trim
    box(g, 24, 0.35, 0.12, '#faf8f5', 0, 0.18, -5.3, 0, false);
    // Left window frame + sky plane + 3D distant city silhouettes
    const skyP = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.4), flat('#a3c6d6'));
    skyP.position.set(-4.8, 3.8, -5.28);
    g.add(skyP);
    [[-6.3, 2.6, 0.9, 2.2], [-5.2, 3.0, 1.0, 3.0], [-4.0, 2.4, 0.85, 1.8], [-3.0, 2.9, 0.95, 2.8]].forEach(([bx, by, bw, bh]) => {
      box(g, bw, bh, 0.08, '#7f9eb2', bx, by, -5.22, 0, false);
    });
    // Mullions
    box(g, 5.4, 0.16, 0.18, '#d8dfe5', -4.8, 6.0, -5.2, 0, false);
    box(g, 5.4, 0.18, 0.22, '#c7d1da', -4.8, 1.6, -5.2, 0, false);
    box(g, 0.14, 4.4, 0.16, '#e4e9ee', -4.8, 3.8, -5.2, 0, false);
    // 3D Desk + Monitor + Bookshelf + Plant
    box(g, 4.2, 0.18, 2.0, '#d5a878', 1.6, 1.85, -1.2);
    box(g, 0.18, 1.8, 1.8, '#b58657', -0.35, 0.9, -1.2);
    box(g, 0.18, 1.8, 1.8, '#b58657', 3.55, 0.9, -1.2);
    // Laptop / Monitor on desk
    box(g, 1.5, 0.95, 0.1, '#313a50', 2.2, 2.6, -1.65, -0.18);
    box(g, 1.36, 0.8, 0.12, '#5cb8e4', 2.2, 2.6, -1.63, -0.18, false);
    box(g, 0.25, 0.35, 0.12, '#313a50', 2.2, 2.05, -1.65);
    // 3D Bookshelf
    box(g, 2.2, 4.8, 0.8, '#cfa274', -1.2, 2.4, -4.8);
    const bookColors = ['#4689b3', '#e52521', '#313a50', '#f5a623', '#2d9452'];
    for (let row = 0; row < 3; row++) {
      for (let b = 0; b < 5; b++) {
        box(g, 0.26, 0.72 + (b % 2) * 0.16, 0.55, bookColors[(row + b) % 5], -1.9 + b * 0.35, 1.3 + row * 1.25, -4.65);
      }
    }
    // 3D Potted Plant
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.32, 0.85, 12), toon('#d8cfc6'));
    pot.position.set(5.4, 0.42, -3.9); pot.castShadow = true; g.add(pot);
    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), toon('#558b57'));
    foliage.position.set(5.4, 1.45, -3.9); foliage.castShadow = true; g.add(foliage);
    // 3D Green Cash Stack Prop on corner of desk
    box(g, 0.9, 0.35, 0.5, '#2d9452', 0.2, 2.12, -0.8, 0.2);
    box(g, 0.22, 0.37, 0.52, '#f7eed8', 0.2, 2.12, -0.8, 0.2);
  }

  // ==================== SET 2: BANK_VAULT (Giant 3D Vault + Cash Pallets) ====================
  {
    const g = sets.bank_vault;
    box(g, 24, 0.2, 18, '#2b3347', 0, -0.1, 0, 0, false);
    box(g, 24, 11, 0.4, '#1d2436', 0, 5.5, -6, 0, false);
    // Giant Circular 3D Vault Door
    const frame = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 0.5, 32), toon('#3c4863'));
    frame.rotation.x = Math.PI / 2; frame.position.set(0, 3.8, -5.6); g.add(frame);
    const door = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 2.9, 0.6, 32), toon('#5a6a85'));
    door.rotation.x = Math.PI / 2; door.position.set(0, 3.8, -5.3); door.castShadow = true; g.add(door);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.14, 12, 24), toon('#f5a623'));
    wheel.position.set(0, 3.8, -4.9); g.add(wheel);
    // 3D Cash Pallets flanking vault
    [[-4.4, -2.5], [4.4, -2.5], [-5.2, 0.2], [5.2, 0.2]].forEach(([px, pz], idx) => {
      box(g, 2.2, 0.22, 1.5, '#9e754a', px, 0.11, pz);
      for (let stack = 0; stack < 3 + (idx % 2); stack++) {
        box(g, 1.8, 0.38, 1.1, stack % 2 ? '#2d9452' : '#46b96f', px, 0.42 + stack * 0.4, pz, (stack % 2) * 0.04);
      }
    });
  }

  // ==================== SET 3: PRESS_PODIUM (3D Auditorium + Live Screen) ====================
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 1024; screenCanvas.height = 512;
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  {
    const g = sets.press_podium;
    box(g, 24, 0.3, 18, '#1b2038', 0, -0.15, 0, 0, false);
    box(g, 24, 11, 0.4, '#242d4d', 0, 5.5, -6, 0, false);
    // Stage platform + wooden podium
    box(g, 14, 0.7, 6.5, '#2d375c', 0, 0.35, -2.5);
    box(g, 1.3, 2.2, 0.9, '#b58354', -2.6, 1.8, -0.8);
    box(g, 1.6, 0.14, 1.1, '#d5a474', -2.6, 2.95, -0.8);
    // Giant 3D Glowing Presentation Screen
    box(g, 8.8, 4.6, 0.22, '#14192b', 1.4, 4.3, -5.65);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4.2), new THREE.MeshBasicMaterial({ map: screenTex }));
    scr.position.set(1.4, 4.3, -5.52);
    g.add(scr);
    // Foreground 3D audience silhouette heads
    for (let i = -5; i <= 5; i++) {
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), flat('#0d101f'));
      h.position.set(i * 1.45, 0.45, 3.8 + (Math.abs(i) % 2) * 0.6);
      g.add(h);
    }
  }

  // ==================== SET 4: SUBURBAN_STREET (3D House + FOR SALE + Cash Pile) ====================
  {
    const g = sets.suburban_street;
    box(g, 34, 0.2, 24, '#8db87a', 0, -0.1, 0, 0, false); // green lawn
    box(g, 34, 0.22, 4.2, '#6c7685', 0, -0.05, 5.5, 0, false); // street
    // 3D Suburban House
    box(g, 6.8, 4.2, 5.2, '#f0ebe3', -2.2, 2.1, -3.2);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.6, 4), toon('#bf4a26'));
    roof.rotation.y = Math.PI / 4; roof.position.set(-2.2, 5.5, -3.2); roof.castShadow = true; g.add(roof);
    box(g, 1.1, 2.2, 0.15, '#4689b3', -2.2, 1.1, -0.55); // front door
    box(g, 1.3, 1.2, 0.15, '#a3c6d6', -4.2, 2.5, -0.55);
    box(g, 1.3, 1.2, 0.15, '#a3c6d6', -0.2, 2.5, -0.55);
    // Giant 3D Cash Pile on Lawn
    for (let i = 0; i < 6; i++) {
      box(g, 1.6, 0.42, 1.0, i % 2 ? '#2d9452' : '#46b96f', 3.4 + (i % 2) * 0.35, 0.22 + i * 0.42, 0.4, i * 0.15);
    }
    // Red FOR SALE Yard Sign
    box(g, 0.14, 2.2, 0.14, '#d8dfe5', 1.4, 1.1, 1.8);
    box(g, 1.6, 1.0, 0.12, '#e52521', 1.4, 1.9, 1.85);
  }

  // ==================== SET 5: HOSPITAL_ROOM (3D Medical Room + Towering Bill Stack) ====================
  {
    const g = sets.hospital_room;
    box(g, 24, 0.2, 16, '#dbe6ea', 0, -0.1, 0, 0, false);
    box(g, 24, 10, 0.3, '#f2f7f8', 0, 5, -5.5, 0, false);
    // Wall Medical Cross
    box(g, 0.45, 1.8, 0.14, '#e52521', -3.6, 4.4, -5.25);
    box(g, 1.8, 0.45, 0.14, '#e52521', -3.6, 4.4, -5.25);
    // 3D Medical Exam Bed
    box(g, 4.2, 0.35, 1.8, '#ffffff', -2.2, 1.5, -1.6);
    box(g, 4.0, 0.25, 1.6, '#4689b3', -2.2, 1.2, -1.6);
    // Giant Towering 3D Medical Bill Stack ($185,500)
    for (let i = 0; i < 10; i++) {
      box(g, 2.0, 0.36, 1.4, i % 2 ? '#ffffff' : '#f7e5e5', 3.4, 0.2 + i * 0.38, -1.4, (i % 3 - 1) * 0.06);
      box(g, 2.04, 0.1, 0.35, '#e52521', 3.4, 0.2 + i * 0.38, -1.4, (i % 3 - 1) * 0.06);
    }
  }

  // ==================== SET 6: CAPITOL_HALL (3D Neoclassical Columns) ====================
  {
    const g = sets.capitol_hall;
    box(g, 28, 0.2, 18, '#dcd6cc', 0, -0.1, 0, 0, false);
    box(g, 28, 12, 0.4, '#1b2b4b', 0, 6, -6.5, 0, false);
    for (let cx = -8; cx <= 8; cx += 4) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 8.5, 18), toon('#f0ece3'));
      col.position.set(cx, 4.25, -4.8); col.castShadow = true; g.add(col);
    }
    box(g, 4.2, 1.9, 1.4, '#8b5e34', 0, 0.95, -1.2);
  }

  // ==================== SET 7: KURZGESAGT_HERO (Midnight Isometric Neon Core) ====================
  const kPulses = [];
  let kCoreOrb = null;
  let kRings = null;
  {
    const g = sets.kurzgesagt_hero;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), new THREE.MeshStandardMaterial({ color: '#0a0d1c', roughness: 0.7 }));
    fl.rotation.x = -Math.PI / 2; g.add(fl);
    kRings = new THREE.Group();
    [3.4, 5.6, 8.0].forEach((r, idx) => {
      const m = new THREE.Mesh(new THREE.RingGeometry(r - 0.07, r + 0.07, 6), flat(idx % 2 === 0 ? '#1ee3ff' : '#ff2a85', { side: THREE.DoubleSide, transparent: true, opacity: 0.6 }));
      m.rotation.x = -Math.PI / 2; m.position.y = 0.04; kRings.add(m);
    });
    g.add(kRings);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 4.2, 6), new THREE.MeshStandardMaterial({ color: '#4c1d6e', emissive: '#ff2a85', emissiveIntensity: 0.75 }));
    core.position.y = 2.1; g.add(core);
    kCoreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 24), flat('#ffffff'));
    kCoreOrb.position.y = 5.3; g.add(kCoreOrb);
    const layout = [[-5.5,-3.5,2.2,'#1ee3ff'],[-5.5,0,3.1,'#ff2a85'],[-5.5,3.5,2.4,'#ff9d00'],[0,-5.5,3.3,'#1ee3ff'],[5.5,-3.5,2.7,'#ff9d00'],[5.5,0,3.0,'#1ee3ff'],[5.5,3.5,2.3,'#ff2a85'],[0,5.5,2.5,'#ff9d00']];
    layout.forEach(([tx, tz, th, col], idx) => {
      box(g, 1.35, th, 1.35, '#131b36', tx, th / 2, tz);
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 1.4), flat(col));
      top.position.set(tx, th + 0.07, tz); g.add(top);
      const pm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.75), flat(col));
      pm.rotation.y = Math.atan2(tx, tz); g.add(pm);
      kPulses.push({ mesh: pm, tx, tz, off: (idx * 0.23) % 1 });
    });
  }

  // Helper to paint live text/chart graphics onto the 3D Press Podium Screen
  function drawPodiumScreen(title, bigStat, subtitle, accent = '#e52521') {
    const ctx = screenCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = accent; ctx.fillRect(0, 0, 1024, 22);
    ctx.fillStyle = '#21243c'; ctx.font = '900 44px Segoe UI, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(title, 512, 115);
    ctx.fillStyle = accent; ctx.font = '900 156px Segoe UI, sans-serif';
    ctx.fillText(bigStat, 512, 310);
    ctx.fillStyle = '#5e6c80'; ctx.font = '700 34px Segoe UI, sans-serif';
    ctx.fillText(subtitle, 512, 415);
    screenTex.needsUpdate = true;
  }

  // Helper: mount a 2D lineless character or prop card INSIDE a 3D set (casts real ground shadow!)
  function add2DCard(setName, drawOrImg, { x = 0, y = 1.6, z = 0, w = 2.4, h = 3.2, rotY = 0 } = {}) {
    let tex;
    if (typeof drawOrImg === 'function') {
      const c = document.createElement('canvas'); c.width = 512; c.height = 640;
      drawOrImg(c.getContext('2d'), 512, 640);
      tex = new THREE.CanvasTexture(c);
    } else {
      tex = new THREE.TextureLoader().load(drawOrImg);
    }
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: 0.15, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = true;
    sets[setName].add(mesh);
    return mesh;
  }

  // Built-in Expressive Lineless 2D Character Painter (zero black outlines, 2-tone cel shading)
  function drawEditorialPerson(ctx, W, H, { shirt = '#4689b3', hair = '#1a2238', skin = '#e2a97e', mood = 'neutral' } = {}) {
    ctx.clearRect(0, 0, W, H);
    // Legs
    ctx.fillStyle = '#1b2438'; ctx.fillRect(190, 410, 52, 200);
    ctx.fillStyle = '#25314a'; ctx.fillRect(268, 410, 52, 200);
    // Torso (2-tone)
    ctx.fillStyle = shirt;
    ctx.beginPath(); ctx.roundRect(156, 220, 200, 210, 48); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.beginPath(); ctx.roundRect(156, 220, 74, 210, [48, 0, 0, 48]); ctx.fill();
    // Neck + chin shadow
    ctx.fillStyle = skin; ctx.fillRect(228, 178, 56, 52);
    ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(228, 184, 56, 22);
    // Pill Head
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.roundRect(184, 56, 144, 152, 64); ctx.fill();
    // Sculpted Hair
    ctx.fillStyle = hair;
    ctx.beginPath(); ctx.ellipse(256, 74, 78, 42, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(178, 52, 156, 46, 24); ctx.fill();
    // Eyes
    ctx.fillStyle = '#141a29';
    ctx.beginPath(); ctx.arc(226, 128, 8, 0, Math.PI * 2); ctx.arc(286, 128, 8, 0, Math.PI * 2); ctx.fill();
    // Brows + Mouth by Mood
    ctx.strokeStyle = '#141a29'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const by = mood === 'shocked' ? 100 : 112;
    ctx.beginPath(); ctx.moveTo(212, by); ctx.lineTo(240, by - (mood === 'worried' ? 6 : 0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(272, by - (mood === 'worried' ? 6 : 0)); ctx.lineTo(300, by); ctx.stroke();
    if (mood === 'shocked') {
      ctx.fillStyle = '#7d3b2b'; ctx.beginPath(); ctx.ellipse(256, 168, 16, 22, 0, 0, Math.PI * 2); ctx.fill();
    } else if (mood === 'worried') {
      ctx.strokeStyle = '#7d3b2b'; ctx.beginPath(); ctx.arc(256, 178, 18, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else {
      ctx.strokeStyle = '#7d3b2b'; ctx.beginPath(); ctx.arc(256, 156, 18, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    }
    if (mood === 'shocked' || mood === 'worried') {
      // Sweat drop!
      ctx.fillStyle = '#56ccf2';
      ctx.beginPath(); ctx.arc(312, 108, 9, 0, Math.PI * 2); ctx.fill();
    }
  }

  function setActiveSet(name) {
    setNames.forEach((n) => { sets[n].visible = (n === name); });
    const isDark = (name === 'kurzgesagt_hero' || name === 'bank_vault' || name === 'press_podium');
    scene.background = new THREE.Color(
      name === 'kurzgesagt_hero' ? '#07060d' :
      name === 'suburban_street' ? '#a3c6d6' :
      name === 'bank_vault' ? '#161c2c' :
      name === 'press_podium' ? '#14192e' : '#f0eeed'
    );
    amb.intensity = isDark ? 0.65 : 0.92;
    key.intensity = isDark ? 1.15 : 1.38;
  }

  function renderFrame({ setName, camPos, camTarget, fov = 38, roll = 0, tSec = 0 }) {
    setActiveSet(setName);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.position.set(camPos[0], camPos[1], camPos[2]);
    camera.lookAt(camTarget[0], camTarget[1], camTarget[2]);
    camera.rotation.z += roll * Math.PI / 180;

    if (setName === 'kurzgesagt_hero') {
      kRings.rotation.y = tSec * 0.2;
      kCoreOrb.position.y = 5.3 + Math.sin(tSec * 2.6) * 0.28;
      for (const p of kPulses) {
        const f = 1.0 - ((p.off + tSec * 0.5) % 1.0);
        p.mesh.position.set(p.tx * f, 0.14, p.tz * f);
      }
    }
    renderer.render(scene, camera);
  }

  return { scene, camera, sets, add2DCard, drawEditorialPerson, drawPodiumScreen, renderFrame };
}

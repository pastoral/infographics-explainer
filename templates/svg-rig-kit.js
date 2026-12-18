/**
 * infographics-explainer — Upgraded Reusable Parametric SVG Character Rig & Prop Kit
 * 100% lineless flat-vector (0px black outlines), 2-tone cel shading, GSAP-ready.
 */

export const CHARACTER_PRESETS = {
  tech_worker: { skin: '#e2a97e', skinShadow: '#c98d63', hair: '#1a2238', shirt: '#4689b3', shirtShadow: '#357096', pants: '#212d45', pantsDark: '#172033', hairStyle: 'swept' },
  executive:   { skin: '#d99c75', skinShadow: '#be7f58', hair: '#3b2f2f', shirt: '#313a50', shirtShadow: '#232a3b', pants: '#1a1f2e', pantsDark: '#111520', hairStyle: 'short', tie: '#e52521' },
  analyst:     { skin: '#f0c4a0', skinShadow: '#d8a67e', hair: '#2c1e35', shirt: '#29a5dc', shirtShadow: '#1d86b8', pants: '#2d3748', pantsDark: '#1e2533', hairStyle: 'bob' },
  scientist:   { skin: '#c6865c', skinShadow: '#a86b44', hair: '#1e2436', shirt: '#eef2f6', shirtShadow: '#d5dde6', pants: '#313a50', pantsDark: '#212838', hairStyle: 'short' },
  citizen:     { skin: '#e2a97e', skinShadow: '#c98d63', hair: '#6b3e26', shirt: '#cb724f', shirtShadow: '#ad5a3a', pants: '#37475a', pantsDark: '#263342', hairStyle: 'swept' },
};

function hairMarkup(style, color) {
  if (style === 'bob') {
    return `<path d="M180,156 C174,98 188,48 246,46 C298,44 316,74 306,112 C294,104 272,96 242,96 C214,96 206,120 202,162 Z" fill="${color}" />`;
  }
  if (style === 'short') {
    return `<path d="M188,118 C184,82 200,52 246,50 C290,48 308,68 302,94 C284,90 264,88 238,90 C216,92 204,104 198,122 Z" fill="${color}" />`;
  }
  return `<path d="M186,128 C178,92 192,52 246,48 C294,44 316,66 306,96 C298,104 274,98 242,96 C220,95 212,110 208,132 Z" fill="${color}" />`;
}

export function mountCharacter(selector, opts = {}) {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  const preset = CHARACTER_PRESETS[opts.preset || 'tech_worker'] || CHARACTER_PRESETS.tech_worker;
  const c = { ...preset, ...opts };
  const id = c.id || 'char1';
  const pose = c.pose || 'seated_laptop';
  const tie = c.tie ? `<polygon points="244,218 256,218 260,316 250,330 240,316" fill="${c.tie}" />` : '';

  const chairAndLegs = pose === 'seated_laptop'
    ? `
      <g id="${id}-chair">
        <polygon points="105,270 158,270 185,468 134,468" fill="#6f8496" />
        <rect x="132" y="454" width="168" height="28" rx="12" fill="#5b6f82" />
        <polygon points="154,480 172,480 144,598 126,598" fill="#6f8496" />
        <polygon points="248,480 266,480 294,598 276,598" fill="#5b6f82" />
      </g>
      <g id="${id}-legs">
        <path d="M220,418 L345,428 L372,566 L332,568 L308,468 L215,464 Z" fill="${c.pantsDark}" />
        <path d="M332,564 L398,576 C408,578 408,596 394,596 L330,596 Z" fill="#101726" />
        <path d="M175,414 L305,424 L334,568 L292,570 L268,468 L175,464 Z" fill="${c.pants}" />
        <path d="M292,566 L362,578 C372,580 372,598 358,598 L290,598 Z" fill="#182236" />
      </g>`
    : `
      <g id="${id}-legs">
        <rect x="234" y="408" width="44" height="176" rx="16" fill="${c.pantsDark}" />
        <path d="M234,574 L298,582 C308,584 308,598 294,598 L232,598 Z" fill="#101726" />
        <rect x="180" y="408" width="44" height="176" rx="16" fill="${c.pants}" />
        <path d="M180,574 L244,582 C254,584 254,598 240,598 L178,598 Z" fill="#182236" />
      </g>`;

  const laptopMarkup = pose === 'seated_laptop'
    ? `
      <g id="${id}-laptop">
        <rect x="278" y="366" width="290" height="22" rx="6" fill="#8092a3" />
        <rect x="278" y="382" width="290" height="6" fill="#6b7d8f" />
        <rect x="350" y="354" width="164" height="12" rx="4" fill="#b8c4cf" />
        <polygon points="482,354 518,244 532,248 498,354" fill="#cfd8e0" />
        <polygon points="482,354 518,244 510,242 475,354" fill="#9fb0bf" />
        <polygon points="478,352 510,246 435,280 435,352" fill="#29a5dc" opacity="0.14" />
      </g>`
    : '';

  const frontArmPath = pose === 'standing_present'
    ? `<path d="M184,256 L268,314 L366,272 C378,266 386,284 374,292 L264,344 L168,284 Z" fill="${c.shirt}" /><ellipse cx="378" cy="278" rx="18" ry="13" fill="${c.skin}" />`
    : `<path d="M184,256 L266,342 L348,342 C360,342 362,364 348,366 L252,368 L168,284 Z" fill="${c.shirt}" /><ellipse cx="358" cy="354" rx="20" ry="13" fill="${c.skin}" />`;

  el.innerHTML = `
    <svg id="${id}-svg" viewBox="0 0 620 640" width="${c.width || 620}" height="${c.height || 640}" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="275" cy="602" rx="200" ry="20" fill="#313a50" opacity="0.16" />
      ${chairAndLegs}
      <g id="${id}-upper">
        <path d="M168,242 C168,214 205,204 242,208 C275,212 296,238 302,295 L292,424 L172,424 C156,368 158,285 168,242 Z" fill="${c.shirt}" />
        <path d="M168,242 C168,214 205,204 222,208 L216,424 L172,424 C156,368 158,285 168,242 Z" fill="${c.shirtShadow}" />
        ${tie}
        <g id="${id}-arm-r" transform-origin="262px 262px">
          <path d="M254,248 L338,324 L388,324 C398,324 402,340 390,344 L322,348 L242,278 Z" fill="${c.shirtShadow}" />
          <ellipse cx="395" cy="334" rx="18" ry="12" fill="${c.skinShadow}" />
        </g>
        <g id="${id}-head" transform-origin="242px 212px">
          <rect x="220" y="182" width="44" height="44" rx="14" fill="${c.skin}" />
          <polygon points="220,188 264,188 264,208 220,218" fill="${c.skinShadow}" />
          <rect x="192" y="76" width="106" height="128" rx="48" fill="${c.skin}" />
          <ellipse cx="276" cy="146" rx="10" ry="6" fill="#d99472" opacity="0.5" />
          <path d="M268,128 C276,132 276,140 268,143" fill="none" stroke="${c.skinShadow}" stroke-width="4" stroke-linecap="round" />
          <circle cx="192" cy="138" r="14" fill="${c.skin}" />
          <circle cx="194" cy="138" r="7" fill="${c.skinShadow}" />
          ${hairMarkup(c.hairStyle, c.hair)}
          <g id="${id}-eyes" transform-origin="262px 128px">
            <circle cx="246" cy="128" r="5.5" fill="#1a2238" />
            <circle cx="278" cy="128" r="5.5" fill="#1a2238" />
          </g>
          <g id="${id}-brows">
            <path id="${id}-brow-l" d="M236,114 Q246,108 255,114" fill="none" stroke="#1a2238" stroke-width="4.5" stroke-linecap="round" />
            <path id="${id}-brow-r" d="M269,114 Q278,108 287,114" fill="none" stroke="#1a2238" stroke-width="4.5" stroke-linecap="round" />
          </g>
          <!-- 6 Mouth States -->
          <path id="${id}-m-happy"   d="M248,162 Q262,174 275,162" fill="none" stroke="#8a4b38" stroke-width="4.5" stroke-linecap="round" />
          <line id="${id}-m-neutral" x1="250" y1="165" x2="274" y2="165" stroke="#8a4b38" stroke-width="4.5" stroke-linecap="round" opacity="0" />
          <path id="${id}-m-worried" d="M248,170 Q262,160 275,170" fill="none" stroke="#8a4b38" stroke-width="4.5" stroke-linecap="round" opacity="0" />
          <ellipse id="${id}-m-shocked" cx="262" cy="166" rx="11" ry="14" fill="#8a4b38" opacity="0" />
          <path id="${id}-m-angry"   d="M248,171 L276,164" fill="none" stroke="#8a4b38" stroke-width="5" stroke-linecap="round" opacity="0" />
          <ellipse id="${id}-m-talk"    cx="262" cy="166" rx="10" ry="7" fill="#8a4b38" opacity="0" />
        </g>
        <g id="${id}-arm-l" transform-origin="204px 264px">
          ${frontArmPath}
        </g>
      </g>
      ${laptopMarkup}
    </svg>`;
}

export function setCharacterExpression(tl, id, at, state) {
  const states = ['happy', 'neutral', 'worried', 'shocked', 'angry', 'talk'];
  states.forEach((s) => tl.set(`#${id}-m-${s}`, { opacity: s === state ? 1 : 0 }, at));
  if (state === 'shocked') {
    tl.to(`#${id}-brows`, { y: -8, duration: 0.14, ease: 'back.out(2)' }, at);
  } else if (state === 'angry') {
    tl.to(`#${id}-brows`, { y: 4, duration: 0.14, ease: 'power2.out' }, at);
  } else {
    tl.to(`#${id}-brows`, { y: 0, duration: 0.18, ease: 'power2.out' }, at);
  }
}

export function wireCharacterTimeline(tl, id, cfg = {}) {
  const start = cfg.start ?? 0;
  const dur = cfg.duration ?? 8.0;
  const pose = cfg.pose || 'seated_laptop';

  // Continuous natural head breathing
  tl.to(`#${id}-head`, { rotation: 2.2, y: 2.5, duration: 0.9, repeat: Math.max(1, Math.floor(dur / 0.9)), yoyo: true, ease: 'sine.inOut' }, start);

  // Arm motion by pose
  if (pose === 'seated_laptop') {
    const reps = Math.max(2, Math.floor(dur / 0.17));
    tl.to(`#${id}-arm-l`, { rotation: -6, duration: 0.16, repeat: reps, yoyo: true, ease: 'sine.inOut' }, start);
    tl.to(`#${id}-arm-r`, { rotation: 6, duration: 0.18, repeat: Math.max(2, reps - 2), yoyo: true, ease: 'sine.inOut' }, start + 0.08);
  } else if (pose === 'standing_present') {
    tl.to(`#${id}-arm-l`, { rotation: -8, duration: 1.1, repeat: Math.max(1, Math.floor(dur / 1.1)), yoyo: true, ease: 'sine.inOut' }, start);
  }

  // Natural eye blinks every ~2.7s (svgOrigin prevents SVG coordinate shift!)
  for (let bt = start + 1.3; bt < start + dur - 0.3; bt += 2.7) {
    tl.to(`#${id}-eyes`, { scaleY: 0.08, svgOrigin: '262 128', duration: 0.06, ease: 'power1.in' }, bt);
    tl.to(`#${id}-eyes`, { scaleY: 1, svgOrigin: '262 128', duration: 0.08, ease: 'power1.out' }, bt + 0.07);
  }

  // Automated talking lip-flap windows via SVG ry attribute (locked at exact mouth cy=166, zero drift!)
  (cfg.talkWindows || []).forEach(([t0, t1]) => {
    const cycles = Math.max(1, Math.floor((t1 - t0) / 0.24));
    tl.set(`#${id}-m-happy`, { opacity: 0 }, t0);
    tl.set(`#${id}-m-talk`, { opacity: 1, attr: { ry: 2 } }, t0);
    tl.to(`#${id}-m-talk`, { attr: { ry: 9 }, duration: 0.12, repeat: cycles * 2 - 1, yoyo: true, ease: 'none' }, t0);
    tl.set(`#${id}-m-talk`, { opacity: 0, attr: { ry: 2 } }, t1);
    tl.set(`#${id}-m-happy`, { opacity: 1 }, t1);
  });

  // Expression keyframes: [{ at, state }, ...]
  (cfg.expressions || []).forEach(({ at, state }) => setCharacterExpression(tl, id, at, state));
}

export function mountServerRack(selector, id = 'srv') {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  el.innerHTML = `
    <svg viewBox="0 0 350 500" width="350" height="500" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="175" cy="466" rx="125" ry="18" fill="#21243c" opacity="0.18" />
      <polygon points="56,74 176,36 296,74 296,448 176,472 56,436" fill="#242c3e" />
      <polygon points="56,74 134,94 134,462 56,436" fill="#1c2233" />
      <polygon points="134,94 296,74 296,448 134,462" fill="#313a50" />
      <polygon points="134,94 148,92 148,460 134,462" fill="#4689b3" />
      <polygon points="282,76 296,74 296,448 282,450" fill="#4689b3" />
      <polygon points="56,74 176,36 296,74 134,94" fill="#3c4863" />
      <g fill="#1c2334">
        <polygon points="154,110 276,96 276,136 154,148" /><polygon points="154,158 276,145 276,185 154,196" />
        <polygon points="154,206 276,194 276,234 154,244" /><polygon points="154,254 276,243 276,283 154,292" />
        <polygon points="154,302 276,292 276,332 154,340" /><polygon points="154,350 276,341 276,381 154,388" />
        <polygon points="154,398 276,390 276,430 154,436" />
      </g>
      <g id="${id}-led-a">
        <rect x="166" y="120" width="38" height="7" rx="3" fill="#29a5dc" /><rect x="214" y="116" width="12" height="7" rx="3" fill="#e52521" />
        <rect x="166" y="216" width="46" height="7" rx="3" fill="#29a5dc" /><rect x="222" y="212" width="16" height="7" rx="3" fill="#e52521" />
        <rect x="166" y="312" width="40" height="7" rx="3" fill="#29a5dc" /><rect x="218" y="308" width="14" height="7" rx="3" fill="#e52521" />
      </g>
      <g id="${id}-led-b">
        <rect x="166" y="168" width="32" height="7" rx="3" fill="#29a5dc" /><rect x="206" y="164" width="22" height="7" rx="3" fill="#e52521" />
        <rect x="166" y="264" width="52" height="7" rx="3" fill="#29a5dc" /><rect x="166" y="360" width="36" height="7" rx="3" fill="#e52521" />
        <rect x="166" y="408" width="48" height="7" rx="3" fill="#29a5dc" />
      </g>
    </svg>`;
}

export function wireServerRack(tl, id = 'srv', start = 0, dur = 8) {
  tl.to(`#${id}-led-a`, { opacity: 0.25, duration: 0.28, repeat: Math.max(2, Math.floor(dur / 0.28)), yoyo: true, ease: 'none' }, start);
  tl.to(`#${id}-led-b`, { opacity: 0.25, duration: 0.34, repeat: Math.max(2, Math.floor(dur / 0.34)), yoyo: true, ease: 'none' }, start + 0.15);
}

export function mountMoneyBolt(selector, id = 'mb') {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  el.innerHTML = `
    <svg viewBox="0 0 330 270" width="330" height="270" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="155" cy="242" rx="120" ry="16" fill="#21243c" opacity="0.16" />
      <polygon points="34,154 176,84 264,132 122,202" fill="#2d9452" />
      <polygon points="34,154 122,202 122,232 34,184" fill="#237541" />
      <polygon points="122,202 264,132 264,162 122,232" fill="#1c5e34" />
      <polygon points="34,114 176,44 264,92 122,162" fill="#46b96f" />
      <polygon points="56,114 174,56 242,92 124,150" fill="#63cf88" />
      <ellipse cx="149" cy="103" rx="22" ry="13" fill="#2d9452" />
      <polygon points="34,114 122,162 122,194 34,146" fill="#2d9452" />
      <polygon points="122,162 264,92 264,124 122,194" fill="#237541" />
      <polygon points="94,84 126,68 214,116 182,132" fill="#f7eed8" />
      <polygon points="182,132 214,116 214,186 182,202" fill="#e5d7b8" />
      <g id="${id}-bolt">
        <polygon points="244,64 196,158 238,158 214,244 294,134 252,134" fill="#f5a623" />
        <polygon points="244,64 252,134 294,134 214,244 248,148 228,148" fill="#e08812" />
      </g>
    </svg>`;
}

export function wireMoneyBolt(tl, id = 'mb', start = 0, dur = 8) {
  tl.to(`#${id}-bolt`, { scale: 1.08, transformOrigin: '245px 150px', duration: 0.45, repeat: Math.max(2, Math.floor(dur / 0.45)), yoyo: true, ease: 'sine.inOut' }, start);
}

export function mountGlobeMascot(selector, id = 'globe', primary = '#4689b3', shadow = '#2f658a') {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  el.innerHTML = `
    <svg viewBox="0 0 260 260" width="260" height="260" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="130" cy="238" rx="80" ry="12" fill="#21243c" opacity="0.18" />
      <circle cx="130" cy="124" r="96" fill="${primary}" />
      <path d="M130,28 A96,96 0 0,1 130,220 A72,96 0 0,0 130,28 Z" fill="${shadow}" />
      <circle cx="102" cy="112" r="14" fill="#ffffff" /><circle cx="158" cy="112" r="14" fill="#ffffff" />
      <circle id="${id}-pup-l" cx="105" cy="112" r="6" fill="#1a2238" /><circle id="${id}-pup-r" cx="161" cy="112" r="6" fill="#1a2238" />
      <path id="${id}-mouth" d="M106,154 Q130,174 154,154" fill="none" stroke="#1a2238" stroke-width="6" stroke-linecap="round" />
    </svg>`;
}

/**
 * infographics-explainer — Cinematic Camera Rig, Transitions & Editorial Micro-Animations
 * Works cleanly inside HyperFrames with GSAP (1920x1080 @ 30fps).
 */

export function createCameraRig(tl, worldEl, spotlightEl = null, opts = {}) {
  const vw = opts.width || 1920;
  const vh = opts.height || 1080;

  /**
   * Smooth camera move to world coordinate (x, y) at zoom & subtle roll (deg).
   * Tip: Land 0.3s AFTER a new hero enters so the camera feels like it "notices" it.
   */
  function shot(t, x, y, zoom = 1.0, rot = 0.0, dur = 1.0, ease = 'power2.inOut') {
    const tx = vw / 2 - x * zoom;
    const ty = vh / 2 - y * zoom;
    tl.to(worldEl, {
      x: tx,
      y: ty,
      scale: zoom,
      rotation: rot,
      transformOrigin: '0px 0px',
      duration: dur,
      ease,
    }, t);

    if (spotlightEl) {
      const r = Math.round(Math.max(360, 760 / Math.max(0.35, zoom)));
      tl.to(spotlightEl, {
        opacity: zoom >= 0.85 ? 0.42 : 0.22,
        duration: dur,
        ease,
      }, t);
      spotlightEl.style.background = `radial-gradient(circle ${r}px at 50% 50%, rgba(16,20,34,0) 45%, rgba(16,20,34,0.55) 100%)`;
    }
  }

  /**
   * Quick 4-frame micro camera shake for verdict stamps, kinetic slams & impacts.
   */
  function shake(t, amp = 10, dur = 0.24) {
    const steps = 4;
    const stepDur = dur / steps;
    for (let i = 0; i < steps; i++) {
      const decay = 1 - i / steps;
      const dx = (i % 2 === 0 ? 1 : -1) * amp * decay;
      const dy = (i % 2 === 0 ? -0.6 : 0.6) * amp * decay;
      tl.to(worldEl, { x: `+=${dx}`, y: `+=${dy}`, duration: stepDur, ease: 'none' }, t + i * stepDur);
    }
  }

  /**
   * Signature 12-frame (0.40s) Infographics Show Rotational Whip-Zoom + Blur transition.
   */
  function whipTransition(outEl, inEl, t) {
    tl.to(outEl, { rotation: -13, scale: 1.46, filter: 'blur(18px)', duration: 0.22, ease: 'power3.in' }, t);
    tl.to(outEl, { opacity: 0, duration: 0.08, ease: 'none' }, t + 0.18);
    tl.set(inEl, { opacity: 1, rotation: 11, scale: 1.38, filter: 'blur(16px)' }, t + 0.14);
    tl.to(inEl, { rotation: 0, scale: 1.0, filter: 'blur(0px)', duration: 0.34, ease: 'power4.out' }, t + 0.14);
  }

  return { shot, shake, whipTransition };
}

/**
 * Clean Editorial Highlight Swipe (non-grunge PenMark) across a key phrase on the spoken word.
 * Wrap target phrase in <span class="hl-phrase" id="hl1">key phrase</span> with position:relative.
 */
export function highlightSwipe(tl, selector, t, dur = 0.42, color = 'rgba(255, 224, 71, 0.58)') {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  if (!el) return;
  el.style.position = 'relative';
  el.style.display = 'inline-block';
  el.style.zIndex = '1';
  const bar = document.createElement('span');
  bar.style.cssText = `
    position:absolute; left:-4px; right:-4px; bottom:2px; height:86%;
    background:${color}; border-radius:4px; z-index:-1;
    transform:scaleX(0); transform-origin:left center;
  `;
  el.appendChild(bar);
  tl.to(bar, { scaleX: 1, duration: dur, ease: 'power2.out' }, t);
}

/**
 * Clean Flat-Vector Verdict Stamp ("BLOCKED", "EXPOSED", "BANKRUPT") + optional camera shake.
 */
export function verdictStamp(tl, selector, t, { rot = -6, shakeRig = null } = {}) {
  tl.set(selector, { opacity: 0, scale: 2.1, rotation: rot - 6 }, Math.max(0, t - 0.01));
  tl.to(selector, { opacity: 1, scale: 1.0, rotation: rot, duration: 0.22, ease: 'back.out(1.6)' }, t);
  if (shakeRig) shakeRig.shake(t + 0.05, 11, 0.22);
}

/**
 * Smooth Numeric Counter Roll-Up timed to spoken numbers.
 */
export function rollingCounter(tl, selector, fromVal, toVal, t, dur = 1.0, { prefix = '', suffix = '' } = {}) {
  const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
  if (!el) return;
  const obj = { v: fromVal };
  tl.to(obj, {
    v: toVal,
    duration: dur,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(obj.v).toLocaleString()}${suffix}`;
    },
  }, t);
}

/**
 * Animated SVG Connector Line (guides camera during Continuous Canvas Glide).
 */
export function drawConnector(tl, svgPathSelector, t, dur = 0.85, ease = 'power2.inOut') {
  const path = typeof svgPathSelector === 'string' ? document.querySelector(svgPathSelector) : svgPathSelector;
  if (!path || !path.getTotalLength) return;
  const len = path.getTotalLength();
  tl.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 }, Math.max(0, t - 0.01));
  tl.to(path, { strokeDashoffset: 0, duration: dur, ease }, t);
}

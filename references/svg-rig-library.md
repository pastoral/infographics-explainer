# Upgraded Reusable SVG Character Rig Library (Option 1 — Default)

`templates/svg-rig-kit.js` provides a zero-dependency ES module that generates **100% lineless (`0 px` black outline), 2-tone cel-shaded, articulated SVG characters and animated editorial props** directly inside HyperFrames.

## Why It Beats Static Cutouts
- **Live Eye Blinks:** `#<id>-eyes` scales `scaleY: 1 → 0.08 → 1` on natural `2.5–3.5 s` intervals.
- **Live Facial Expression Swaps (`setExpression`):** Instant GSAP-driven swaps between `happy`, `neutral`, `worried`, `shocked`, `angry`, and `talking` (automated lip-flap cycle synced to VO ranges!).
- **Articulated Arm Poses:** Independent `#<id>-arm-l` and `#<id>-arm-r` pivot groups supporting `typing`, `pointing`, `shrugging`, `presenting`, and `idle`.
- **Instant Cast Diversity via Color Tokens:** Generate 20+ unique characters from 5 built-in presets (`tech_worker`, `executive`, `analyst`, `scientist`, `citizen`) by overriding `skin`, `skinShadow`, `hair`, `shirt`, `shirtShadow`, `pants`, and `hairStyle` (`swept`, `bob`, `bun`, `short`).

## Quick Usage Inside HyperFrames `index.html`

```html
<div id="hero-char"></div>
<script type="module">
  import { mountCharacter, wireCharacterTimeline, mountServerRack, mountMoneyBolt } from './assets/js/svg-rig-kit.js';

  mountCharacter('#hero-char', {
    id: 'alex',
    preset: 'tech_worker',       // tech_worker | executive | analyst | scientist | citizen
    pose: 'seated_laptop',       // seated_laptop | standing_present | standing_idle
    hairStyle: 'swept',          // swept | bob | short
    shirt: '#4689b3',
    shirtShadow: '#357096',
  });

  // Automatically wires natural blinks, typing/gesturing, talking mouth, and timed expression changes!
  wireCharacterTimeline(tl, 'alex', {
    start: 0,
    duration: 8.0,
    pose: 'seated_laptop',
    talkWindows: [[0.4, 2.4], [3.0, 7.6]],
    expressions: [
      { at: 0.0, state: 'happy' },
      { at: 2.62, state: 'shocked' },
    ],
  });
</script>
```

## Reusable Animated Props Included in `svg-rig-kit.js`
- `mountServerRack(selector, id)` + `wireServerRack(tl, id, start, dur)` — 3/4 isometric slate/blue server cabinet with alternating live-blinking cyan & red LEDs.
- `mountMoneyBolt(selector, id)` + `wireMoneyBolt(tl, id, start, dur)` — 2-tone isometric cash stack + pulsing high-voltage amber lightning bolt.
- `mountGlobeMascot(selector, id, color)` — Anthropomorphic cartoon globe/brand sphere with expressive eyes & mouth for Infographics Show visual metaphors.

# infographics-explainer

Global AI agent skill for producing broadcast-grade **16:9 YouTube explainer videos** (`8–15 min` long-form or `30–90 s` pilots) combining **The Infographics Show** lineless flat-vector editorial system (`80–85%`) with **Kurzgesagt** luminous 2.5D/3D hero shots (`15–20%`).

## Two Selectable Production Stacks (Interactive Per Video)
1. **Option 1 — Pure Code (Default / Recommended):** `HyperFrames + Remotion + Three.js + Upgraded Reusable SVG Character Rig Library + FFmpeg`
2. **Option 2 — Flow Hybrid:** `Google Flow + HyperFrames + Remotion + Three.js + FFmpeg`

## Included Files (V2 — Semi-3D Staged World Engine)
- `SKILL.md` — Interactive intake (`Stage 0`), V2 hard bans on PowerPoint text cards, high shot density (`12–18` shots/min) & end-to-end production stages (`Stages 1–7`)
- `infographics-explainer-workflow.pdf` — Visual step-by-step workflow reference
- `templates/semi3d-world-kit.js` — **`cartoon-3d-short`-inspired 16:9 Three.js Semi-3D World Engine** (`ink: 0` lineless 2-tone cel shading, real cast shadows, 7 reusable 3D architectural sets: `office_home`, `suburban_street`, `bank_vault`, `press_podium`, `hospital_room`, `capitol_hall`, `kurzgesagt_hero`, plus lit 2D character cards!)
- `scripts/look_check.py` — Mandatory 8-frame chapter look-check contact sheet generator before full episode render
- `references/design-bible.md` — 30 fps measured telemetry, hex palettes, 12-frame whip-zoom & storytelling blueprint
- `references/cinematic-motion.md` — Continuous canvas glides, `0.3 s` camera-noticing delay, spotlight focus, projected vector map zoom & clean micro-animations
- `references/svg-rig-library.md` + `templates/svg-rig-kit.js` — Parametric lineless SVG character rig & animated prop library
- `references/flow-prompts.md` + `scripts/extract_cutout.py` — Option 2 lineless Flow prompts & `FLOODFILL_FIXED_RANGE` cutout extractor
- `scripts/make_map.py` + `templates/geo-map-kit.js` — Natural Earth / TopoJSON projection + lineless SVG map zoom, active→visited region fills, route arcs & pulsing pins
- `templates/camera-rig.js` — Continuous camera rig, spotlight focus, 12-frame whip-zoom, highlight swipe, verdict stamp + shake, rolling counter & animated connectors
- `templates/remotion-chart/PowerChart.tsx` — Remotion React/SVG animated data chart starter
- `templates/kurzgesagt-hero.js` — Deterministic Three.js Kurzgesagt 2.5D isometric glowing hero module
- `templates/chapter-stitch.ps1` — Disk-safe chapter render, FFmpeg concat, broadcast grain & `-16.5 LUFS` master

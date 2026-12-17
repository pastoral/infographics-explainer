# infographics-explainer

Global AI agent skill for producing broadcast-grade **16:9 YouTube explainer videos** (`8–15 min` long-form or `30–90 s` pilots) combining **The Infographics Show** lineless flat-vector editorial system (`80–85%`) with **Kurzgesagt** luminous 2.5D/3D hero shots (`15–20%`).

## Two Selectable Production Stacks (Interactive Per Video)
1. **Option 1 — Pure Code (Default / Recommended):** `HyperFrames + Remotion + Three.js + Upgraded Reusable SVG Character Rig Library + FFmpeg`
2. **Option 2 — Flow Hybrid:** `Google Flow + HyperFrames + Remotion + Three.js + FFmpeg`

## Included Files
- `SKILL.md` — Interactive intake (`Stage 0`) & end-to-end production stages (`Stages 1–7`)
- `infographics-explainer-workflow.pdf` — Visual one-page step-by-step workflow reference
- `references/design-bible.md` — 30 fps measured telemetry, hex palettes, 12-frame whip-zoom & storytelling blueprint
- `references/svg-rig-library.md` + `templates/svg-rig-kit.js` — Parametric lineless SVG character rig & animated prop library
- `references/flow-prompts.md` + `scripts/extract_cutout.py` — Option 2 lineless Flow prompts & `FLOODFILL_FIXED_RANGE` cutout extractor
- `templates/remotion-chart/PowerChart.tsx` — Remotion React/SVG animated data chart starter
- `templates/kurzgesagt-hero.js` — Deterministic Three.js Kurzgesagt 2.5D isometric glowing hero module
- `templates/chapter-stitch.ps1` — Disk-safe chapter render, FFmpeg concat, broadcast grain & `-16.5 LUFS` master

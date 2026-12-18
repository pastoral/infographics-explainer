---
name: infographics-explainer
description: >-
  Create broadcast-grade 16:9 YouTube explainer videos (8-15 min long-form or 30-90s pilots)
  combining The Infographics Show's lineless flat-vector editorial system (80-85%) with
  Kurzgesagt's luminous 2.5D/3D hero-shot layer (15-20%). Supports two selectable production
  stacks chosen interactively before every video: (1) Default Pure Code — HyperFrames +
  Remotion + Three.js + Upgraded Reusable SVG Character Rig Library + FFmpeg; (2) Flow Hybrid —
  Google Flow lineless cutouts + HyperFrames + Remotion + Three.js + FFmpeg. Use when the user
  asks for "infographics-explainer", "infographics-expaliner", an Infographics Show style video,
  a Kurzgesagt-upgraded explainer, or a long-form 16:9 animated explainer.
---

# Infographics Explainer Production Skill — V3 (Illustrated Flat-Vector + Frame-Locked Pose-Swap)

Produces broadcast-grade `1920×1080 @ 30 fps` YouTube explainers modeled directly on **The Infographics Show** (80–85% runtime) + **Kurzgesagt** luminous hero beats (15–20% runtime), proven via frame-for-frame training remake verification.

Read these bundled references as needed during production:
- **Visual & Storytelling Specs:** `references/design-bible.md`
- **Google Flow Lineless Prompts & Frame-Locked Pose-Swap Guide:** `references/flow-prompts.md` + `scripts/extract_cutout.py`
- **Cinematic Camera Transitions, Map Zoom & Micro-Animations:** `references/cinematic-motion.md` + `templates/camera-rig.js` + `templates/geo-map-kit.js` + `scripts/make_map.py`
- **Remotion Data-Viz Starter:** `templates/remotion-chart/PowerChart.tsx`
- **Three.js Abstract Hero Core (Optional for Abstract Data/Space ONLY):** `templates/kurzgesagt-hero.js`
- **SVG Rig & Prop Kit (Optional Pure-Code Mode):** `references/svg-rig-library.md` + `templates/svg-rig-kit.js`
- **Pre-Render Visual Gate & Disk-Safe Stitch:** `scripts/look_check.py` + `templates/chapter-stitch.ps1`

---

## Mandatory V3 Quality Rules (Learned From Real Remakes)
1. **HARD BAN #1 — No HTML PowerPoint Text Cards:** NEVER render paragraphs or bulleted lists inside white CSS boxes on dot-grids. Visuals must act out the narration literally (0 words of prose on screen unless it is a short 2–4 word kinetic slam, 1-sentence speech bubble, `Date/Location` pill, or `FACT SOURCE:` bar).
2. **HARD BAN #2 — No Primitive 3D Boxes for Rooms/People:** NEVER build houses, offices, desks, or characters out of primitive Three.js `BoxGeometry`/`CylinderGeometry` blocks. Use **full-bleed 16:9 lineless flat-vector illustrations** (`0 px` black outlines, 2-tone cel shading) for all story scenes and Kurzgesagt hero scenes!
3. **Frame-Locked Pose-Swaps for Real Character Acting:** Generate 2–3 matching 16:9 stills of the same room using `--ref <sceneA.jpg>` in Google Flow (`run_batch.py`, `munir-hoque` → automatic failover) so characters react, lift cloches, lean back shocked, or gesture seamlessly on the exact spoken word.
4. **Dynamic 2D Camera Grammar + Pure-Code Kinetic Overlays:** Animate every illustrated scene in HyperFrames with smooth pull-backs, tight 2-shot punch-ins, ECU reaction zooms, panoramic horizontal pans, vertical scroll transitions, and 12-frame rotational whip-zooms—layered with live animated SVG overlays (falling sweat drops, floating currency `-¥`/`-$`, scrolling wall calendars, anthropomorphic sphere mascots, rolling tumbleweeds, wind ribbons).
5. **Burned-In Captions + Editorial Capsule Text (ON by Default):**
   - Generate word-timed lower-third captions (`3–4` words per cue via `scripts/make_captions_html.py` from Whisper `vo_words.json`) rendered in bold white geometric sans with crisp dark stroke/shadow + optional keyword highlight capsule, positioned cleanly above the bottom `FACT SOURCE:` bar (`bottom: 106px`).
   - Always retain the signature editorial capsule system: top-left `📅 Date` / `📍 Location` / `👤 Person` rounded pills, bottom-center `FACT SOURCE:` bar, bold 2–4 word kinetic slams (`NOT AT 65`), 1-sentence speech bubbles, and word-exact `highlightSwipe` / `verdictStamp` / `rollingCounter`.
6. **Remotion Graphs & Charts Wherever Applicable:** Whenever the script cites data, trends, ratios, comparisons, or financial/economic numbers, render a dedicated **Remotion React/SVG animated chart** (`templates/remotion-chart/`) and mount it cleanly in HyperFrames as `<video class="clip">` (and use `geo-map-kit.js` for geography/map beats).
7. **Mandatory Visual Approval Gates:** Show the user the **Scene Contact Sheet** before animating, and run `scripts/look_check.py` on Chapter 1 before rendering Chapters 2–9.

---

## Stage 0: Mandatory Interactive Intake (ALWAYS RUN FIRST)

**Never write a script, generate assets, or scaffold code before asking the user these clarifying questions** (use `ask_question` when available):

1. **Production Stack (choose per video):**
   - **(Recommended / Default) Option 1 — Pure Code:** `HyperFrames + Remotion + Three.js + Upgraded Reusable SVG Character Rig Library + FFmpeg` (100% deterministic code, articulated blinking/talking/emoting SVG rigs, live blinking SVG props, zero AI-image rate limits).
   - **Option 2 — Google Flow Hybrid:** `Google Flow + HyperFrames + Remotion + Three.js + FFmpeg` (richer illustrated lineless flat-vector Flow backdrops & transparent cutouts + Remotion charts + Three.js hero shots).
2. **Target Format & Length:**
   - **(Recommended) Long-form 16:9 YouTube Explainer (`8–15 min`, `1920×1080 @ 30 fps`, chapter-rendered)**
   - **Short Pilot / Hook Test (`30–90 s`, `1920×1080 @ 30 fps`)**
   - **Vertical Short (`60–120 s`, `1080×1920 @ 30 fps`)**
3. **Topic & Niche Palette (User provides topic OR Agent pitches 5 viral ideas):**
   - Ask whether the user already has a topic/brief OR wants 5 high-CTR topic pitches with 3-Beat Myth-Shatter hooks first.
   - Niche palette: `Tech & AI` (clean editorial daylight + midnight neon hero) | `Finance & Economy` (warm off-white `#f0eeed`, trust blue `#4689b3`, danger red `#e52521`) | `Geopolitics, Science & Space` (muted steel/plum or cosmic indigo `#190e2d`) | `General / Mixed Explainer` (adaptive per act).
4. **Voiceover & Audio Plan:**
   - `I will provide the recorded / ElevenLabs VO file` (recommended for final episodes)
   - `Generate placeholder / TTS VO`
   - `SFX + ambient score only` (fastest for visual pilot tests)

---

## Stage 1: Story, 3-Beat Hook & Chapter Architecture

Follow `references/design-bible.md`:
1. **0–30 s Hook ("3-Beat Myth-Shatter", `175–200 WPM`):**
   - `0–4 s`: Bold threat/thesis slam (`4–8 words`) + giant red/white kinetic word slam (`NOT FREE`, `IS DEAD`, `COLLAPSING`).
   - `4–14 s`: Name the conventional wisdom / false comfort.
   - `14–30 s`: Shatter it (`"It's all a lie."` / `"And that's the best case scenario."`) and open the core information gap.
2. **Modular 60–90 s Chapters (Mandatory for 8–15 min videos):**
   - Split an 8–15 min script into **8–12 chapters (`60–90 s` each)** so HyperFrames never stalls on a monolithic 20,000-frame browser render.
   - Tag every chapter with:
     - `📅 Date` / `📍 Location` / `👤 Person` top-left editorial pills
     - `FACT SOURCE: <domain>` bottom-center authority citations
     - Pattern interrupts every `45–60 s` (12-frame rotational whip-zoom, quote card, Remotion chart, or palette shift)
     - **Kurzgesagt Hero Beats (`15–20%`):** Hook climax, Act 2 isometric system mechanism, and Act 4 finale.
3. Present the script outline & chapter beat sheet to the user for **approval** before building assets.

---

## Stage 2: Audio-First Timing & Loudness Spec

- **VO Pacing:** `166–183 WPM` (`152 WPM` during Kurzgesagt hero sequences for visual breathing room).
- If user provides VO, transcribe word timestamps with `faster_whisper` (resample to 16 kHz mono WAV -> NumPy float32 array) to drive kinetic slams, Remotion chart cues, and SVG character mouth/expression triggers.
- **Audio Mix Target:** `-16.5 LUFS` integrated (`-16.4 to -18.4 LUFS` acceptable), **`2.0–2.5 LU` LRA**, **`-2.0 dBFS`** true peak. Include crisp UI pops on pills/charts, airy whoosh on 12-frame whip-zooms, and sub-bass impact hits on Kurzgesagt hard cuts.

---

## Stage 3: Visual Asset Pipeline (Branch by Selected Stack)

### Branch A — Option 1 (Default): Pure Code (`SVG Rig Kit + Remotion + Three.js`)
1. **Characters & Props (`templates/svg-rig-kit.js`):**
   - Instantiate lineless (`0 px` black outline, 2-tone cel shading) articulated SVG characters using `createSvgCharacter({ archetype, skin, hair, shirt, pose })`.
   - Animate live eye blinks (`scaleY: 1 → 0.08 → 1`), rhythmic forearm typing/gesturing, head nods, and **live expression swaps** (`happy`, `neutral`, `worried`, `shocked`, `angry`, `talking`) synced to VO beats.
   - Use handcrafted lineless SVG backgrounds (`office`, `boardroom`, `city_street`, `lab`, `space_void`) and live-animated SVG props (blinking server rack LEDs, pulsing lightning/money stacks, anthropomorphic globe/brand mascots).
2. **Data Visualizations (Remotion):**
   - Build animated charts, bar races, counters, and maps in `remotion-chart/` using `templates/remotion-chart/PowerChart.tsx` (`spring()` + `interpolate()`).
   - Render each chart clip via `npx remotion render ... --browser-executable="<chrome.exe>" --concurrency=2` to `assets/remotion_<name>.mp4`, and mount inside HyperFrames `<video class="clip" ...>`.

### Branch B — Option 2: Google Flow Hybrid (`Flow Cutouts + Remotion + Three.js`)
1. **Generate Lineless Flat-Vector Assets (`references/flow-prompts.md`):**
   - Every prompt MUST enforce `100% lineless flat vector, ZERO black outlines, crisp 2-tone cel shading, no text, no watermark`.
   - Backdrops: `16:9` aspect with uncluttered negative space for overlays.
   - Characters & Props: `1:1` aspect isolated on **pure solid `#FFFFFF` white background**, no floor shadow.
   - Run via `D:\Skill\pet-show\google-flow\run_batch.py` (pass `"16:9"` or `"1:1"` as 4th tuple element). If `gflow` CLI hits bootstrap/WAF failure across profiles, fall back cleanly to the built-in `image-generator` subagent and note it to the user.
2. **Clean Transparent Cutout Extraction:**
   - Run `scripts/extract_cutout.py` using **`cv2.FLOODFILL_FIXED_RANGE`** from border seeds (`loDiff=(14,14,14)`) so interior white highlights stay 100% opaque with zero white halo.
3. **Mandatory Contact-Sheet Approval Gate:**
   - Assemble a labeled contact sheet (backdrops + cutouts on checkerboard), visually inspect it with `read_file`, and **get explicit user `"approve"`** before wiring into HyperFrames.
4. **Remotion Data-Viz:** Same as Branch A—render Remotion data charts to `assets/remotion_*.mp4`.

---

## Stage 4: Kurzgesagt Hero-Upgrade Layer (Both Options)

For the **15–20% high-retention hero beats** (hook reveal, complex system mechanism, Act 4 climax):
- Use `templates/kurzgesagt-hero.js` (live deterministic **Three.js** WebGL loaded from local `assets/js/three.module.min.js`—never CDN).
- Enforce Kurzgesagt telemetry:
  - Deep midnight void `#07060d`, heavy radial vignette (`0.62`), volumetric spotlight cone.
  - Isometric 30° monoliths / concentric circuit rings / glowing central core with additive radial bloom sprites (`#1ee3ff`, `#ff2a85`, `#ff9d00`) and animated conduit energy pulses.
  - **Razor 1-frame hard cut** into the hero shot + slow majestic camera dolly (`held` readability at closing thesis card).

---

## Stage 5: HyperFrames Assembly & Motion Rules

- **Offline-First Assets:** Always copy local `gsap.min.js` and `three.module.min.js` into `assets/js/` and use system/local fonts (never `cdn.jsdelivr.net` or `fonts.googleapis.com`, which time out in headless renders).
- **Register Timeline:** Always bind `window.__timelines["main"] = tl;` on `<div id="root" data-composition-id="main" data-width="1920" data-height="1080" data-fps="30" data-duration="...">`.
- **On-1s Continuous Motion:** Keep `held_pct < 3%` in Infographics scenes (subtle `3–5%` camera push/pan on every shot `>2.5 s`).
- **Three-Tier Scene-Change System (`references/cinematic-motion.md` + `templates/camera-rig.js`):**
  1. **Continuous Canvas Glide (`0.8–1.4 s`):** Within-act transitions across related cards, timelines, or map cities—pull back (`0.35×`), glide along a drawing `drawConnector` or `drawRouteArc` with `±1°` subtle roll, track a soft spotlight on the active hero, and land `0.3 s` *after* the next hero pops in.
  2. **12-Frame (`0.40 s`) Rotational Whip-Zoom (`whipTransition`):** Between distinct scene archetypes (Office → Data Chart)—`-13° / 1.46× / blur(18px)` out (`power3.in`), `+11° / 1.38× / blur(16px) → crisp` in (`power4.out`) + whoosh SFX.
  3. **Razor 1-Frame Hard Cut:** Entering a Kurzgesagt Three.js hero shot + sub-bass impact hit.
- **Projected Vector Maps & Deep Map Zoom (`scripts/make_map.py` + `templates/geo-map-kit.js`):**
  - For geopolitics, supply-chain, or travel beats, project Natural Earth / TopoJSON boundaries (`albers`/`equirect`/`mercator`) into pure lineless SVG (`editorial` or `kurzgesagt` theme) with `zoomToPlace` (`1× → 5×` razor-sharp), `highlightRegion` (active `#e52521` → visited `#f5a623`), `drawRouteArc`, and collision-free `dropMapPin`.
- **Word-Exact Editorial Micro-Animations (`templates/camera-rig.js`):** Land `highlightSwipe`, `verdictStamp` (with auto 4-frame micro-shake), `rollingCounter`, and map fills on exact spoken word timestamps from Whisper.
- **Burned-In Captions & Editorial Overlays:** Word-timed lower-third captions (`scripts/make_captions_html.py`, `bottom: 106px`, bold white sans + dark stroke/shadow + keyword capsule highlight), top-left context pills, bottom-center `FACT SOURCE:` bar, quote speech bubbles, giant red/white kinetic slams, persistent bottom-left watermark.

---

## Stage 6: Disk-Safe Render, FFmpeg Stitch & Broadcast Mastering

Use `templates/chapter-stitch.ps1` (PowerShell 5.1 compatible — never `&&`):
1. Always set `$env:TEMP = "E:\hf_temp"; $env:TMP = "E:\hf_temp"` and pass `--frames-cache-dir off` to `npx hyperframes render` so `C:` never fills up.
2. Render each 60–90 s chapter independently (`out/ch01.mp4`..`out/chNN.mp4`).
3. Concatenate chapters with `ffmpeg -f concat -safe 0`, apply subtle organic broadcast grain (`-vf "noise=alls=2:allf=t+u"`), master audio to **`-16.5 LUFS` / `LRA 2.0–2.5 LU` / `TP -2.0 dBFS`**, encode H.264 (`crf 17`, `yuv420p`, `+faststart`), and delete `E:\hf_temp`.

---

## Stage 7: Mandatory Visual & Audio Verification

Before delivering the final MP4:
1. Run `ffprobe` + `ffmpeg -af ebur128=peak=true` and verify `1920×1080`, `30 fps`, exact duration, and `-16.0 to -18.5 LUFS`.
2. Extract an 8–16 frame verification contact sheet covering Beat 1, mid-whip-zoom transition, Remotion chart, character/prop animations, and Kurzgesagt Three.js hero shots.
3. Visually inspect the contact sheet with `read_file` to confirm zero clipped text, zero cutout halos, crisp Three.js bloom, and clean layout before handing off to the user.

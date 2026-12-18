# Design Bible Reference (30 fps Measured Benchmarks)

Distilled from `224,199` frames (`2h 04m`) across 7 *The Infographics Show* videos + 1 *Kurzgesagt* video at exact `30 fps`.

## 1. Core Telemetry Targets

| Metric | Infographics Core (80–85% Runtime) | Kurzgesagt Hero Layer (15–20% Runtime) |
| :--- | :--- | :--- |
| **Resolution / FPS** | `1920×1080 @ 30 fps` (on-1s continuous) | `1920×1080 @ 30 fps` (on-1s sub-pixel dolly) |
| **Outlines** | **`0 px` Lineless Flat Vector** (`1–2 px` UI/charts only) | **`0 px` Lineless Vector/3D** + bright rim edges |
| **Cut Cadence** | `8–13 cuts/min` (narrative/tech/finance) · `19–27/min` (action/geo) | `6–8 cuts/min` (`ASL 7–8 s`), razor 1-frame hard cuts |
| **Held Frames %** | `1.1–2.6%` (always subtle pan/zoom/motion) | `12–16%` (deliberate visual breathing room) |
| **Luminance / Sat** | Bright editorial (`Lum 103–159`, `Sat 89–136`) | Deep theatrical void (`Lum ~42`, `Sat ~189`) |
| **Vignette Ratio** | Minimal (`0.93–1.01`) | Strong radial stage vignette (`0.62`) |
| **Transitions** | **12-frame (`0.40 s`) rotational whip-zoom + blur** | Clean **1-frame hard cut** on beat |
| **VO Pacing** | `166–183 WPM` (`175–210 WPM` in 0–30 s hook) | `150–155 WPM` measured cadence |
| **Audio Master** | `-16.5 LUFS`, `LRA 2.0–2.5 LU`, `TP -2.0 dBFS` | `-16.5 LUFS`, `LRA 2.0–2.5 LU`, `TP -2.0 dBFS` |

## 2. Calibrated Color Palettes (Exact Hex)
- **Editorial Daylight / Finance / Tech:**
  - Wall/Canvas: `#f0eeed`, `#daddda` · Sky: `#a3c6d6` · Wood Floor: `#ebd2b0`
  - Structural Dark Slate: `#313a50`, `#21243c`, `#16142f`
  - Trust Blue: `#4689b3`, `#29a5dc`, `#5e9fc4`
  - Skin/Warm Wood: `#e2a97e`, `#d99c75`, `#cb724f` · Alert Red: `#e52521` · Gold Bolt: `#f5a623`
- **Geopolitics / Tension:** `#372c3b`, `#151325`, `#5f8ea3`, `#dcb07e`, `#bf4a26`
- **Space / Cosmic Threat:** `#190e2d`, `#221b3e`, `#2f326e`, `#5c7bbb`, `#d6b955`, `#b74929`
- **Kurzgesagt Hero Void & Neon:**
  - Deep Void: `#07060d`, `#0a0d1c`, `#131b36`
  - Neon Cyan: `#1ee3ff` · Magenta: `#ff2a85` · Violet: `#7b2fff` · Amber: `#ff9d00`

## 3. Burned-In Captions & Editorial Capsule Anatomy
1. **Burned-In Lower-Third Captions (ON by Default):** `3–4` words per cue from Whisper `vo_words.json` (`scripts/make_captions_html.py`), `44–50 px` bold `900` weight geometric sans, `#ffffff` fill with crisp dark `#141824` stroke/shadow (and optional `#ffe047` / `#e52521` highlight capsule on key words), positioned cleanly at `bottom: 106px` above the `FACT SOURCE:` bar.
2. **Top-Left Context Capsule Pills:** White rounded card (`border-radius: 12px`, `border: 1.5px solid #e2e8ee`, soft shadow) + colored square icon (`#f5a623` calendar, `#e52521` location pin, `#4689b3` person) + bold `#21243c` sans text.
3. **Bottom-Center Authority Citation Capsule:** Split pill — `#1a1d26` left (`FACT SOURCE:`) + `#ffffff` right (`iea.org` / `ssa.gov`).
4. **Hook Kinetic Word Slam (0–10 s):** Giant `100–164 px` uppercase `900` weight geometric sans inside `#e52521` red bar (`NOT AT 65`, `IS DEAD`) with `back.out(1.5)` scale-in + `4`-frame micro camera shake.
5. **Quote Speech Bubble:** White rounded card (`border-radius: 20px`, `2px solid #d5dfe8`), bold dark text with key phrase highlighted in `#e52521`.
6. **Remotion Data Charts & Graphs:** Used wherever data, trends, ratios, or financial comparisons appear—rendered via `templates/remotion-chart/` and mounted cleanly as `<video class="clip">` inside HyperFrames.
7. **Bottom-Left Watermark:** Compact translucent dark pill (`rgba(22,20,47,0.72)`) + `#29a5dc` icon square.

## 4. 8–15 Minute Storytelling & Retention Blueprint
- **0:00–0:35 Hook (3-Beat Myth-Shatter):** Threat Slam (`0–4 s`) → Conventional Wisdom (`4–14 s`) → Twist/Escalation (`14–35 s`).
- **Act 1 (`0:35–3:00`):** Ground the threat in a real date, place, or person (`📅`, `📍`, `FACT SOURCE:`).
- **Act 2 (`3:00–6:30`):** Explain the hidden mechanism using Remotion data charts + **1 Kurzgesagt Isometric Hero Diagram**. Pattern interrupt every `45–60 s`.
- **Act 3 (`6:30–10:30`):** Systemic escalation from individual → global/industry scale; stack concrete numbers (`60–150` stats in finance/geo episodes).
- **Act 4 (`10:30–12:30`):** **Kurzgesagt Hero Climax** + desaturated reflection or human-scale thesis.
- **Outro (last `30–45 s`):** Fast visual recap (`2–4 s` cuts) bridging straight into next topic CTA.

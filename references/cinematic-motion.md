# Cinematic Motion, Camera Transitions & Map Animation Guide

Adapted selectively from `cinematic-film` (`Moh4696/cinematic-skill`) to elevate **scene changes, camera choreography, map zooms, and micro-animations** inside `infographics-explainer` **without conflicting with our clean lineless flat-vector (`0 px` outline) + Kurzgesagt aesthetic**.

> **Style Boundary Rule:** Adopt the *camera grammar, word-exact timing, continuous canvas glides, spotlight focus, and projected vector map animations*. **Do NOT adopt** grunge textures, distressed fonts, cork-board pins, or torn paper — keep every shape 100% clean lineless editorial or Kurzgesagt neon.

---

## 1. Scene-Change & Transition Matrix (Choose by Story Beat)

| Transition Type | Duration | Best Used When | Motion Curve & Feel |
| :--- | :--- | :--- | :--- |
| **1. Continuous Canvas Glide** *(NEW)* | `0.8–1.4 s` | Moving between related facts, timeline clusters, or map cities **within the same act** | Camera pulls back (`0.35×`), glides along a drawing `ConnectorLine` or `RouteArc` with `±1°` subtle roll, and lands `0.3 s` after the next hero enters. |
| **2. 12-Frame Rotational Whip-Zoom** | `0.40 s` | Jumping to a **new scene archetype** (e.g., Office → Data Chart) | Outgoing tilts `-13°`, scales `1.46×`, `blur(18px)` (`power3.in`); incoming enters `+11°`, `1.38×`, `blur(16px)` and settles crisp (`power4.out`) + whoosh SFX. |
| **3. Razor 1-Frame Hard Cut** | `0.03 s` | Entering a **Kurzgesagt Hero Shot** or dramatic reveal | Zero blur, instant palette flip (`Lum 140 → Lum 42`) on exact beat + sub-bass impact hit. |

---

## 2. Continuous Camera & Spotlight Grammar (`templates/camera-rig.js`)

1. **One Hero Per Line + Spotlight Dimming:** Keep only one focal point lit per narration beat; gently track a soft radial spotlight over `(x, y)` so peripheral cards/regions dim slightly (`opacity 0.25–0.45`) and the viewer's eye never wanders.
2. **0.3 s "Camera Noticing" Delay:** Land the camera on a new hero `0.3 s` **after** the card, prop, or pin pops in. It feels like a living camera reacting to the story rather than robotic lock-step movement.
3. **Push-In on the Punchline Word:** Steadily push camera zoom (`0.85× → 1.05× → 1.22×`) as the narrator approaches the key word.
4. **Pull-Back for Connection:** Zoom out (`0.30×–0.45×`) when showing how two entities, cities, or companies connect, then zoom back into Cluster B as the connector/route finishes drawing.
5. **Subtle Micro-Roll (`±0.6° to ±1.5°`):** Slight rotation drift between camera keyframes gives flat vector boards subtle cinematic weight.
6. **Word-Exact Hits:** Every stamp, highlight swipe, counter roll, and region fill must land on the **exact spoken word timestamp** from Whisper (`word_t`), never lazily at the start of a sentence.

---

## 3. Vector Map Animation & Deep Map Zoom (`scripts/make_map.py` + `templates/geo-map-kit.js`)

For geopolitics, supply-chain, trade, finance, or travel stories:
1. **Build True Projected Boundaries (Zero Slivers):**
   - Create `map.json` with Natural Earth / `us-atlas` / `world-atlas` TopoJSON/GeoJSON + projection (`albers` for a country, `equirect`/`mercator` for regions/world) + named `[lat, lon]` places.
   - Run `python scripts/make_map.py --project <episode_dir>` → outputs `assets/prep/map_<name>.json`.
2. **Mount as Razor-Sharp Vector SVG (`templates/geo-map-kit.js`):**
   - Renders crisp lineless SVG polygons styled in either **`editorial`** theme (ocean `#a3c6d6`, land `#eef1f4`, active `#e52521`, visited `#f5a623`) or **`kurzgesagt`** theme (ocean `#07060d`, land `#141d38`, active `#ff2a85`, visited `#1ee3ff`).
   - Because it is pure SVG vectors inside a camera-rig wrapper, **deep Map Zooms (`1× → 5×`) stay infinitely crisp**.
3. **4 Core Map Animations:**
   - **Deep Map Zoom (`zoomToPlace`):** Glide & zoom smoothly onto any city/country with subtle `±1°` roll.
   - **Active → Visited Region Fill (`highlightRegion`):** Light up the active country/state in alert red (`#e52521` or neon `#ff2a85`), then transition it to warm gold/visited (`#f5a623` or `#1ee3ff`) once the story moves on so the viewer tracks history visually.
   - **Curved Route Arc (`drawRouteArc`):** Animated quadratic Bézier flight/trade/cable arc drawing from Place A → Place B while the camera follows the arc tip.
   - **Collision-Free Pin & Label (`dropMapPin`):** Pulsing dot/pin + editorial pill label placed cleanly on `side: "left" | "right"` away from neighboring pins.

---

## 4. Clean Flat-Vector Micro-Animations (`templates/camera-rig.js`)

- **Editorial Highlight Swipe (`highlightSwipe`):** Translucent `#ffe047` (editorial) or `#1ee3ff` (Kurzgesagt) highlighter bar sweeps left-to-right across a key phrase inside a quote card or news clipping on the exact spoken word.
- **Verdict Stamp + Auto-Shake (`verdictStamp`):** Clean flat bold badge (`BLOCKED`, `EXPOSED`, `BANKRUPT`, `DENIED`) slams down (`scale 2.1 → 1.0`, `rot -6°`) with an automatic `4`-frame micro camera shake.
- **Rolling Counter (`rollingCounter`):** Smoothly rolls numeric figures (`$0 → $50,000`, `460 → 1,050 TWh`) timed to spoken numbers.
- **Animated Connector Line (`drawConnector`):** Clean dashed/solid vector line drawing between two cards/clusters to guide the camera during a Continuous Canvas Glide.

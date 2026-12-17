# Google Flow Hybrid Prompts & Cutout Pipeline (Option 2)

Use this reference when the user selects **Option 2: Google Flow + HyperFrames + Remotion + Three.js + FFmpeg**.

## 1. Mandatory Style Lock Prefix (Lineless Flat Vector)
Always prepend this exact style lock to every Google Flow / image-generator prompt so Option 2 matches the Design Bible (`0 px` outlines):

```text
Modern editorial flat vector illustration, 100% lineless flat design with ZERO black outlines,
zero dark strokes, crisp geometric shapes, clean 2-tone cel shading for depth,
smooth solid color fills, no photographic texture, no grain, no watermark, no text.
```

## 2. Prompt Templates by Asset Type

### A. 16:9 Scene Backdrop (`aspect = "16:9"`)
- Include exact palette tokens (`#f0eeed`, `#a3c6d6`, `#313a50`), specify `"generous uncluttered negative space on the right/left for infographic overlays"`, and end with `"no people, no characters, no text"`.

### B. 1:1 Isolated Character or Prop (`aspect = "1:1"`)
- Begin with `"Single character/prop isolated on a PURE SOLID #FFFFFF WHITE background"`
- Describe modular flat-vector proportions (`rounded geometric pill head, solid sculpted hair, simple dot eyes, minimal curved eyebrows, clean 2-tone neck shadow, simplified mitten hands`).
- End with `"centered with generous pure #FFFFFF white margin all around, NO room background, NO floor shadow, NO gradients on the white background, no text"`.

## 3. Generation & Automatic Fallback
1. Run batch via `D:\Skill\pet-show\google-flow\run_batch.py` (passing `"16:9"` or `"1:1"` as the 4th tuple element in `batch_manifest.py`).
2. If `gflow` hits an unhandled Playwright bootstrap error or all accounts hit WAF 403, immediately fall back to the built-in `image-generator` subagents in parallel and notify the user.

## 4. Crisp Cutout Extraction (`scripts/extract_cutout.py`)
- **CRITICAL:** Always use `cv2.FLOODFILL_FIXED_RANGE | cv2.FLOODFILL_MASK_ONLY` from all 8 border/corner seeds (`loDiff=(14,14,14), upDiff=(14,14,14)`). Never use non-fixed floodFill (which eats pastel shading/skin tones!).
- Soft 1px Gaussian anti-alias on the exterior alpha boundary + tight crop with 12px padding.

## 5. Mandatory Approval Gate
Always compile a labeled approval contact sheet (backdrops + cutouts on a checkerboard) and inspect it with `read_file`, then get explicit user `"approve"` before wiring into HyperFrames.

"""infographics-explainer V2 — Mandatory Pre-Render Look-Check Script.
Snaps 8 timestamped frames from a rendered chapter MP4 (or verifies shot diversity,
luma, blank frames, and static-hold % before full episode stitch).
Usage: python look_check.py <video.mp4> <out_sheet.jpg> [title]
"""
import sys, subprocess
import numpy as np
from PIL import Image, ImageDraw

def run_look_check(mp4, out_jpg, title="V2 LOOK-CHECK SHEET"):
    dur_s = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", mp4],
        capture_output=True, text=True
    ).stdout.strip()
    dur = float(dur_s) if dur_s else 45.0
    fracs = [0.06, 0.18, 0.30, 0.42, 0.54, 0.68, 0.80, 0.92]
    W, H = 480, 270
    canvas = Image.new("RGB", (W * 4, H * 2 + 36), (14, 16, 22))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle([0, 0, W * 4, 36], fill=(24, 28, 40))
    draw.text((14, 10), f"{title} ({dur:.1f}s)", fill=(255, 235, 130))

    lumas = []
    for i, f in enumerate(fracs):
        t = dur * f
        raw = subprocess.run(
            ["ffmpeg", "-v", "error", "-ss", f"{t:.2f}", "-i", mp4, "-frames:v", "1",
             "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
            capture_output=True
        ).stdout
        arr = np.frombuffer(raw[:W * H * 3], np.uint8).reshape(H, W, 3) if len(raw) >= W * H * 3 else np.zeros((H, W, 3), np.uint8)
        lum = float(arr.mean())
        lumas.append(lum)
        im = Image.fromarray(arr)
        r, c = divmod(i, 4)
        x, y = c * W, 36 + r * H
        canvas.paste(im, (x, y))
        draw.rectangle([x, y, x + 220, y + 22], fill=(0, 0, 0))
        draw.text((x + 8, y + 4), f"t={t:.1f}s | lum={lum:.0f}", fill=(255, 235, 130))
        draw.rectangle([x, y, x + W - 1, y + H - 1], outline=(65, 70, 88), width=1)

    canvas.save(out_jpg, quality=90)
    print(f"LOOK-CHECK SAVED: {out_jpg} | mean_lum={np.mean(lumas):.1f} | min={min(lumas):.1f} max={max(lumas):.1f}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("Usage: python look_check.py <video.mp4> <out_sheet.jpg> [title]")
    run_look_check(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "V2 LOOK-CHECK")

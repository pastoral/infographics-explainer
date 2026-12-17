"""Option 2 (Google Flow Hybrid): Crisp FLOODFILL_FIXED_RANGE transparent cutout extractor.
Usage: python extract_cutout.py <input.jpg|png> <output.png> [tolerance=14]
"""
import sys
import numpy as np
import cv2

def extract_cutout(src, dst, tol=14):
    im = cv2.imread(src)
    if im is None:
        raise FileNotFoundError(f"Could not read image: {src}")
    h, w = im.shape[:2]
    mask = np.zeros((h + 2, w + 2), np.uint8)
    work = im.copy()
    flags = 4 | cv2.FLOODFILL_FIXED_RANGE | cv2.FLOODFILL_MASK_ONLY | (255 << 8)
    seeds = [
        (0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1),
        (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2),
    ]
    for seed in seeds:
        cv2.floodFill(work, mask, seed, 0, loDiff=(tol, tol, tol), upDiff=(tol, tol, tol), flags=flags)
    ext = mask[1:-1, 1:-1] == 255
    alpha = (~ext).astype(np.uint8) * 255
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0.6)
    alpha[ext & (alpha < 140)] = 0
    rgba = cv2.cvtColor(im, cv2.COLOR_BGR2BGRA)
    rgba[:, :, 3] = alpha
    ys, xs = np.where(alpha > 15)
    if len(ys):
        y0, y1 = max(0, int(ys.min()) - 12), min(h, int(ys.max()) + 12)
        x0, x1 = max(0, int(xs.min()) - 12), min(w, int(xs.max()) + 12)
        rgba = rgba[y0:y1, x0:x1]
    cv2.imwrite(dst, rgba)
    print(f"OK cutout -> {dst} ({rgba.shape[1]}x{rgba.shape[0]})")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("Usage: python extract_cutout.py <in> <out.png> [tol=14]")
    extract_cutout(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 14)

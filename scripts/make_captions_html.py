"""infographics-explainer V3.1 — Timed Lower-Third Caption Layer Generator.
Reads Whisper vo_words.json and emits an HTML/GSAP caption snippet (3-5 words per cue,
bold white sans with crisp dark outline/shadow + optional highlighted keyword capsule).
Usage: python make_captions_html.py <vo_words.json> <out_captions.json> [start_sec=0] [end_sec=9999]
"""
import sys, json

def build_cues(words, start_s=0.0, end_s=9999.0, max_words=4):
    chunk = []
    cues = []
    for w in words:
        if w["e"] <= start_s or w["s"] >= end_s:
            continue
        txt = w["w"].strip()
        if not txt:
            continue
        chunk.append({"w": txt, "s": max(0.0, round(w["s"] - start_s, 2)), "e": round(min(w["e"], end_s) - start_s, 2)})
        end_punct = txt.endswith((".", "!", "?", ",", ";", ":"))
        if len(chunk) >= max_words or end_punct:
            cues.append({
                "start": chunk[0]["s"],
                "end": max(chunk[-1]["e"], round(chunk[0]["s"] + 0.35, 2)),
                "text": " ".join(c["w"] for c in chunk),
            })
            chunk = []
    if chunk:
        cues.append({
            "start": chunk[0]["s"],
            "end": max(chunk[-1]["e"], round(chunk[0]["s"] + 0.35, 2)),
            "text": " ".join(c["w"] for c in chunk),
        })
    return cues

if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("Usage: python make_captions_html.py <vo_words.json> <out_cues.json> [start] [end]")
    data = json.load(open(sys.argv[1], encoding="utf8"))
    s0 = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
    s1 = float(sys.argv[4]) if len(sys.argv) > 4 else 9999.0
    cues = build_cues(data["words"], s0, s1)
    json.dump(cues, open(sys.argv[2], "w", encoding="utf8"), indent=2)
    print(f"WROTE {len(cues)} caption cues -> {sys.argv[2]}")

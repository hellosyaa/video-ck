"""Gabung masa perkataan ElevenLabs (3 bahagian) jadi satu src/duduk/words.json."""
import json, re, sys
OFFSETS = [0.6, 53.8, 123.4]  # mula setiap bahagian dalam public/audio/narasi.mp3
out, intag = [], False
for i, off in enumerate(OFFSETS, 1):
    for w in json.load(open(f"{sys.argv[1]}/{i}.json"))["words"]:
        t = w["text"]
        if t.startswith("["): intag = True
        if intag:
            if t.endswith("]"): intag = False
            continue
        ar = bool(re.search(r"[\u0600-\u06ff]", t))
        s, e = round(w["start"] + off, 3), round(w["end"] + off, 3)
        if ar and out and out[-1].get("ar") and s - out[-1]["e"] < .5 and not out[-1]["t"].endswith("."):
            out[-1]["t"] += " " + t; out[-1]["e"] = e
        else:
            out.append({"t": t, "s": s, "e": e, **({"ar": True} if ar else {})})
json.dump(out, open("src/duduk/words.json", "w"), ensure_ascii=False, indent=0)
print(len(out), [w["t"] for w in out if w.get("ar")])

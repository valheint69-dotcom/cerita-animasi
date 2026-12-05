import json, subprocess

SPEED = 1.15
TAIL = 0.5
TAIL_LAST = 0.8

def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
        "format=duration", "-of", "csv=p=0", path]).decode().strip())

# speed up audio files
for i in range(1, 11):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"segs/seg{i}.mp3",
                    "-filter:a", f"atempo={SPEED}", f"segs/spd{i}.mp3"], check=True)

scenes = []
t = 0.0
for i in range(1, 11):
    d = dur(f"segs/spd{i}.mp3")
    data = json.load(open(f"segs/seg{i}.json"))
    words = [{"w": w["w"], "s": round(t + w["s"] / SPEED, 3), "e": round(t + w["e"] / SPEED, 3)}
             for w in data["words"]]
    tail = TAIL_LAST if i == 10 else TAIL
    scenes.append({"n": i, "start": round(t, 3), "voDur": round(d, 3),
                   "end": round(t + d + tail, 3), "words": words})
    print(i, "vo", round(d, 2), "scene", round(t, 2), "->", round(t + d + tail, 2))
    t = scenes[-1]["end"]

json.dump({"total": round(t, 3), "scenes": scenes}, open("timeline.json", "w"), ensure_ascii=False, indent=1)
print("TOTAL", round(t, 2))

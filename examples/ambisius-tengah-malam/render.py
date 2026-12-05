import http.server, json, os, subprocess, sys, threading
from playwright.sync_api import sync_playwright

FPS = 30
PORT = int(sys.argv[3]) if len(sys.argv) > 3 else 8142
FSTART = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 0
FEND = int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].isdigit() else None
OUT = "output.mp4"

timeline = json.load(open("timeline.json"))
TOTAL = timeline["total"]
html = open("video-frame.html").read().replace("__TIMELINE_JSON__", json.dumps(timeline))
open("anim_run.html", "w").write(html)

os.makedirs("frames", exist_ok=True)
os.makedirs("verify", exist_ok=True)
nframes = int(TOTAL * FPS) + 1

handler = http.server.SimpleHTTPRequestHandler
srv = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()

only = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].isdigit() else None
if FEND is None: FEND = nframes
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
    page = browser.new_page(viewport={"width": 1080, "height": 1920})
    page.goto(f"http://127.0.0.1:{PORT}/anim_run.html")
    page.wait_for_function("window.__ready === true", timeout=30000)
    if only == "test":
        for sc in timeline["scenes"]:
            t = sc["start"] + (sc["end"] - sc["start"]) * 0.55
            page.evaluate(f"window.__setTime({t})")
            page.screenshot(path=f"verify/test-s{sc['n']:02d}.jpg", type="jpeg", quality=88)
        beats = [
            (timeline["scenes"][2]["start"] + 4.5, "test-s03-bubble"),
            (timeline["scenes"][3]["start"] + 3.6, "test-s04-alarms"),
            (timeline["scenes"][6]["start"] + 2.2, "test-s07-shock"),
            (timeline["scenes"][7]["start"] + 3.2, "test-s08-badges"),
            (0.8, "test-hook"),
        ]
        for t, name in beats:
            page.evaluate(f"window.__setTime({t})")
            page.screenshot(path=f"verify/{name}.jpg", type="jpeg", quality=88)
        print("test frames done")
    else:
        for i in range(FSTART, min(FEND, nframes)):
            path = f"frames/f{i:05d}.jpg"
            if os.path.exists(path) and os.path.getsize(path) > 5000:
                continue
            t = i / FPS
            page.evaluate(f"window.__setTime({t})")
            page.screenshot(path=path, type="jpeg", quality=88)
            if i % 150 == 0: print("frame", i, "/", nframes, flush=True)
        print("frames done", nframes)
    browser.close()
srv.shutdown()

if only == "test" or os.environ.get("SKIP_MUX"):
    raise SystemExit

# ---- audio: VO segs (sped) at scene starts, low music, loudnorm ----
inputs = ["-framerate", str(FPS), "-i", "frames/f%05d.jpg"]
for sc in timeline["scenes"]:
    inputs += ["-i", f"segs/spd{sc['n']}.mp3"]
nseg = len(timeline["scenes"])
inputs += ["-stream_loop", "-1", "-i", "/home/hatch/workspace/es-batu/music-ep2.wav"]
i_mus = 1 + nseg

fc = []
labels = []
for idx, sc in enumerate(timeline["scenes"]):
    ms = int(sc["start"] * 1000)
    fc.append(f"[{1+idx}:a]adelay={ms}|{ms},apad[vo{idx}]")
    labels.append(f"[vo{idx}]")
fc.append(f"[{i_mus}:a]volume=0.09,atrim=0:{TOTAL}[mus]")
labels += ["[mus]"]
fc.append("".join(labels) + f"amix=inputs={len(labels)}:duration=first:dropout_transition=0,"
          "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]")

subprocess.run(["ffmpeg", "-y", "-v", "error"] + inputs +
               ["-filter_complex", ";".join(fc),
                "-map", "0:v", "-map", "[a]", "-t", str(TOTAL),
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19",
                "-c:a", "aac", "-b:a", "160k", OUT], check=True)
print("MUX DONE")
out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
    "format=duration:stream=codec_type,width,height,r_frame_rate", "-of", "default=noprint_wrappers=1", OUT]).decode()
print(out)
vol = subprocess.run(["ffmpeg", "-i", OUT, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
for line in vol.stderr.splitlines():
    if "mean_volume" in line or "max_volume" in line: print(line.strip())

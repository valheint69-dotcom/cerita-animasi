# cerita-animasi

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Format](https://img.shields.io/badge/format-9%3A16%20vertical-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

**Open-source toolkit for producing vertical (9:16) story animations for TikTok, YouTube Shorts, and Reels — entirely with code.**

`cerita-animasi` renders narrated short-form animations without a video editor: 3D low-poly backgrounds built with [three.js](https://threejs.org/), code-drawn 2D characters (SVG rigs), deterministic frame capture with [Playwright](https://playwright.dev/), TTS narration with word-level karaoke captions, and final muxing with [ffmpeg](https://ffmpeg.org/).

Everything is generated from a script and a timeline — no manual keyframing, no stock footage, no pasted images.

## What it does

- Turns a written story script into a finished 1080×1920, 30fps narrated video
- Draws characters in code (SVG rigs) with reusable poses and expressions
- Builds 3D low-poly environments (rooms, villages, streets) with three.js
- Syncs karaoke captions word-by-word to the narration track
- Varies camera angles per scene (wide, medium, close-up, over-shoulder, top-down)
- Renders deterministically: same input, same frames, every time

## Features

- **Code-drawn characters** — SVG rigs with pose/expression helpers (standing, sitting, sleeping, shocked, laughing, thought bubbles, props)
- **3D backgrounds** — low-poly three.js sets with per-scene lighting (night / dawn / day)
- **Karaoke captions** — word-level highlight synced to TTS word timestamps, positioned in the platform safe zone
- **Deterministic rendering** — a `__setTime(t)`-driven HTML scene captured frame-by-frame with Playwright + SwiftShader, so it runs headless on any Linux box (no GPU required)
- **Narration-first editing** — scenes are cut ~0.5s after each narration segment ends: full-duration voice-over with no dead air
- **Audio finishing** — background music ducked under the voice, loudness normalized to −14 LUFS for social platforms

## Architecture

```
 script.md ──► storyboard frames ──► TTS voice-over (+ word timestamps)
                                            │
                                            ▼
                                    timeline.json
                                            │
        ┌───────────────────────────────────┴───────────────────────────────────┐
        │  video-frame.html  (three.js 3D set + SVG character rigs)          │
        │  window.__setTime(t) drives every animation deterministically     │
        └───────────────────────────────────┬───────────────────────────────────┘
                                            │  Playwright captures 30fps frames
                                            ▼
                              frames/*.png ──► ffmpeg mux ──► output.mp4
                                            (+ VO, music, loudnorm)
```

See [docs/pipeline.md](docs/pipeline.md) for the full walkthrough.

## Quick start

Requirements: Node.js ≥ 18, Python ≥ 3.10, ffmpeg.

```bash
git clone https://github.com/<your-username>/cerita-animasi.git
cd cerita-animasi

# JavaScript deps (three.js)
npm install

# Python deps (Playwright)
pip install -r requirements.txt
python -m playwright install chromium

# Render the included example
cd examples/ambisius-tengah-malam
python render.py
```

> The example expects a `timeline.json` and voice-over segments generated from the script. See [docs/pipeline.md](docs/pipeline.md) for how those are produced.

## Examples

Produced with this pipeline:

| Title | Format | Notes |
|---|---|---|
| **Ambisius Tengah Malam** | 75s, 10 scenes | Full source included in [`examples/ambisius-tengah-malam/`](examples/ambisius-tengah-malam/) — thought-bubble icons pop in synced to narration words |
| **Kisah Logis — Ngecas sambil main HP** | 84s, 10 scenes | Myth-busting format: 3D room set, single narrator, karaoke captions |
| **Bang Farel (Ep. 1 & 2)** | ~2min each | 2D stickman-chibi characters on a 3D low-poly village diorama |

## Project structure

```
cerita-animasi/
├── src/                          # Generic templates to start your own series
│   ├── rig.js                    #   Character rig template (SVG)
│   └── render.py                 #   Frame-capture + mux script
├── examples/
│   └── ambisius-tengah-malam/    # Complete worked example (script, rig, scenes)
├── docs/
│   └── pipeline.md               # End-to-end production pipeline
├── package.json
└── requirements.txt
```

## Roadmap

- [ ] CLI wrapper (`cerita new <project>`, `cerita render`) to scaffold projects
- [ ] More rig templates (side-view walk cycles, two-character dialogue scenes)
- [ ] Pluggable TTS backends (local TTS, ElevenLabs, others) behind one interface
- [ ] Lip-sync mouth animation driven by audio amplitude
- [ ] Scene transition library (whip pan, zoom punch, match cut)
- [ ] Thumbnail generator from storyboard frames

## License

[MIT](LICENSE) © Cerita Animasi Contributors

## Contributing

Issues and pull requests are welcome. Please open an issue first for major changes.

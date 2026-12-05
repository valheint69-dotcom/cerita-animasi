# Production pipeline

How a `cerita-animasi` video goes from a text script to a finished MP4.

## Overview

```
1. Script      →  2. Storyboard  →  3. Voice-over  →  4. Timeline
                                                              │
        6. Mux (ffmpeg)  ←  5. Frame render (Playwright)  ←──┘
              │
              ▼
        output.mp4 (1080×1920, 30fps, −14 LUFS)
```

## 1. Script

Write the narration as a plain Markdown file, split into scenes. One scene ≈ one narration segment ≈ one camera setup.

Rules that work well for short-form:

- **Hook in the first 2 seconds** — a paradox, a question, or a bold claim.
- **Full-duration narration** — no silent gaps; every second carries story.
- **One idea per scene** — if a sentence needs a new background, it's a new scene.
- End on a punchline or a call to action ("tag a friend who…").

See `examples/ambisius-tengah-malam/naskah-final.md` for a complete script.

## 2. Storyboard

Before animating, render one still frame per scene (`storyboard-frame.html?sb=N`) and review them as images. This catches composition problems (character placement, overlaps, caption position) while they're still cheap to fix.

Caption standard: karaoke phrases, `bottom: 540px` on a 1080×1920 canvas — high enough to clear the TikTok/Shorts UI zone, low enough to stay out of the action.

## 3. Voice-over

Generate narration per scene segment with any TTS engine. What matters is **word-level timestamps**: the karaoke caption highlight and keyword-synced visual pops (e.g. icons appearing inside a thought bubble exactly when they're named) are driven by them.

Engines used so far:

- Local TTS (fast, free) for drafts
- ElevenLabs (`eleven_v4`) for final narration — returns word timestamps directly

## 4. Timeline

`build_timeline.py` merges the voice-over segments and word timestamps into `timeline.json`:

- Scene start/end times (each scene ends ~0.5s after its narration segment)
- Word start times for caption highlighting
- Keyword triggers for visual events (icon pops, camera pushes, alarm shakes)

## 5. Frame render

`video-frame.html` contains the full animated scene: a three.js 3D set plus SVG character rigs, all driven by one deterministic function:

```js
window.__setTime(t) // positions every element for time t (seconds)
```

`render.py` serves the page locally, opens it in headless Chromium (Playwright + SwiftShader, no GPU needed), steps `__setTime` at 30fps, and screenshots each frame to `frames/`.

Camera work is part of the timeline: each scene picks its own framing (wide, medium, close-up, over-shoulder, top-down) with gentle push-ins, so the video never sits on one static angle.

## 6. Mux

ffmpeg assembles the frames, lays the voice-over on top, ducks background music under the voice (volume ≈ 0.09), and normalizes loudness to −14 LUFS (`loudnorm I=-14`) — the level social platforms expect.

## Verification

Before delivery, extract frames from the **final** MP4 (start, middle of each scene, end) and eyeball them: correct scene, caption in sync, no silent stretches > ~1s, audio peaks sane. The `verify/` folder (git-ignored) holds these frames.

## Revisions

Re-render only the affected scene's frames and re-mux with the same audio chain — the total duration and narration stay identical. Ship revisions under a **new filename** (`-v2`, `-v3`, …) so phone caches never serve the old cut.

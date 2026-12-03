# Football Stories — video engine

Story-driven football videos in a "Dossier" style: kinetic text, chapter cards,
animated stats, maps, rebuilt news cards and charts. Every video is code
([Remotion](https://remotion.dev)), so Claude Code can write and edit it.

## How a video gets made

1. **Script**: `stories/<id>/script.json` holds one segment per scene: the narration (`text`), the visual (`scene`) and its data (`props`).
2. **Voice**: `python3 scripts/build_voice.py <id>`
   - If `public/stories/<id>/vo-recorded/<segment-id>.wav` exists, **your recording is used**.
   - Otherwise a placeholder AI voice (Piper) is generated into `vo-ai/`.
   - Writes `src/generated/<id>.json`, which times every scene to the audio.
3. **Preview**: `npm run studio` (live editor in the browser).
4. **Render**: `npm run render:pilot` → `out/messi-pilot.mp4`; `npm run still:thumb` → thumbnail.

## Recording your voice
Record each segment as its own WAV, named after the segment id (`01-hook.wav`,
`02-title.wav`, …), drop them in `public/stories/messi-pilot/vo-recorded/`, rerun
step 2 and render. Scene lengths adjust automatically.

## Scene library (`src/components`)
| scene | what it shows |
|---|---|
| `hook` | kinetic cold-open text, highlighted keywords |
| `title` | case-file title card with stamp |
| `chapter` | chapter number + serif title |
| `stats` | big counting-up numbers |
| `map` | great-circle journey between two places + distance |
| `napkin` | handwritten document **recreation** (always labelled) |
| `chart` | single-series bar chart, highlighted record, running total, optional news card |
| `outro` | next-episode tease, subscribe, end-screen slots |

## Rules for visuals
- No match or broadcast footage. Headlines are **rebuilt** as cards with outlet + date cited, never screenshotted.
- Photos: Wikimedia Commons (CC, credit on screen) or licensed only.
- The `07-chart` news card is a placeholder. Replace it with a real, cited article before publishing.

## Setup
```
npm install
pip install piper-tts && scripts/get_voice.sh
```
Rendering on a machine without Chrome: Remotion downloads its own browser automatically.

## Status
- `MessiPilot` (16:9): done.
- `MessiPilotShort` (9:16): **draft**. The layout still needs a vertical pass.
- Captions use estimated word timing; switch to Whisper timestamps once real recordings exist.

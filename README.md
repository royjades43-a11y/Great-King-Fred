# Football Stories — video engine

Story-driven football videos in a "Dossier" style: kinetic text, chapter cards,
animated stats, maps, rebuilt news cards and charts. Every video is code
([Remotion](https://remotion.dev)), so Claude Code can write and edit it.

## How a video gets made

1. **Script**: `stories/<id>/script.json` holds one segment per scene: the narration (`text`), the visual (`scene`) and its data (`props`).
2. **Voice**: `python3 scripts/build_voice.py <id>`
   - If `public/stories/<id>/vo-recorded/<segment-id>.wav` exists, **your recording is used**.
   - Otherwise a placeholder AI voice (Piper) is generated into `vo-ai/`.
   - Whisper transcribes each clip for **per-word timestamps**, aligned back to the script text.
   - Writes `src/generated/<id>.json`, which times every scene to the audio.
   - Segments with `"silent": true, "hold": 4.6` have no voice: music swells and sound effects carry the beat (used for chapter cards).
3. **Preview**: `npm run studio` (live editor in the browser).
4. **Render**: `npm run render:pilot` → `out/messi-pilot.mp4`; `npm run still:thumb` → thumbnail.

## Recording your voice
Record each segment as its own WAV, named after the segment id (`01-hook.wav`,
`02-title.wav`, …), drop them in `public/stories/messi-pilot/vo-recorded/`, rerun
step 2 and render. Scene lengths adjust automatically.

## Syncing animation to words
Scenes take `cues` in their props, naming the word that triggers each beat, e.g.
`"cues": {"stamp": "napkin"}` makes the stamp land as the word "napkin" is spoken.
In code: `cue("napkin", fallbackFraction, nth)` returns the frame.

## Sound
`scripts/make_sound.sh` synthesises an original sound kit (whoosh, boom, key, pen, stamp, tick) and a
placeholder music bed. The bed ducks under the voice and swells during silent beats. Replace `public/audio/bed.mp3`
with a licensed track (YouTube Audio Library / Epidemic Sound) before publishing.

## Scene library (`src/components`)
| scene | what it shows |
|---|---|
| `hook` | kinetic cold-open text, highlighted keywords |
| `title` | case-file title card with stamp |
| `chapter` | **silent beat**: "CHAPTER" types on, number draws, title lands on an impact |
| `stats` | big counting-up numbers |
| `doorframe` | pencil height marks climb a doorframe while the boy barely grows; average line + gap |
| `calendar` | month pages flip and get stamped; yearly cost counts up |
| `map` | rejection cards, camera pull-out, plane flies the great-circle route + distance |
| `napkin` | pen writes a document **recreation** (always labelled) in sync with the voice, then a stamp |
| `chart` | single-series bar chart, highlighted record, running total, optional news card |
| `outro` | next-episode tease, subscribe, end-screen slots |

## Rules for visuals
- No match or broadcast footage. Headlines are **rebuilt** as cards with outlet + date cited, never screenshotted.
- Photos: Wikimedia Commons (CC, credit on screen) or licensed only.
- The `07-chart` news card is a placeholder. Replace it with a real, cited article before publishing.

## Setup
```
npm install
pip install piper-tts faster-whisper && scripts/get_voice.sh
scripts/make_sound.sh
```
Rendering on a machine without Chrome: Remotion downloads its own browser automatically.

## Status
- `MessiPilot` (16:9): done.
- `MessiPilotShort` (9:16): **draft**. The layout still needs a vertical pass.

#!/usr/bin/env python3
"""Build the voiceover + timeline for a story.

For every segment in stories/<id>/script.json:
  1. If public/stories/<id>/vo-recorded/<segment>.wav exists (YOUR recording), use it.
  2. Otherwise synthesise a placeholder with Piper TTS into vo-ai/.
Then write src/generated/<id>.json with each segment's audio path and duration,
which the Remotion composition uses to time every scene.

Usage: python3 scripts/build_voice.py messi-pilot [--voice path/to/model.onnx]
"""
import argparse, json, subprocess, sys, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

def duration(path: Path) -> float:
    with wave.open(str(path)) as w:
        return w.getnframes() / float(w.getframerate())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("story")
    ap.add_argument("--voice", default=str(ROOT / "voices" / "en_GB-alan-medium.onnx"))
    ap.add_argument("--force", action="store_true", help="re-synthesise AI placeholders")
    a = ap.parse_args()

    script = json.loads((ROOT / "stories" / a.story / "script.json").read_text())
    pub = ROOT / "public" / "stories" / a.story
    out = []
    for seg in script["segments"]:
        rec = pub / "vo-recorded" / f"{seg['id']}.wav"
        ai = pub / "vo-ai" / f"{seg['id']}.wav"
        if rec.exists():
            src, kind = rec, "recorded"
        else:
            if a.force or not ai.exists():
                ai.parent.mkdir(parents=True, exist_ok=True)
                subprocess.run([sys.executable, "-m", "piper", "-m", a.voice, "-f", str(ai),
                                "--length-scale", "1.05", "--sentence-silence", "0.25"],
                               input=seg["text"].encode(), check=True, capture_output=True)
            src, kind = ai, "ai"
        d = duration(src)
        out.append({**seg, "audio": str(src.relative_to(ROOT / "public")), "voice": kind,
                    "duration": round(d, 3)})
        print(f"{seg['id']:<12} {kind:<9} {d:5.1f}s")

    script["segments"] = out
    dst = ROOT / "src" / "generated" / f"{a.story}.json"
    dst.write_text(json.dumps(script, indent=2))
    print(f"total voice: {sum(s['duration'] for s in out):.1f}s -> {dst.relative_to(ROOT)}")

if __name__ == "__main__":
    main()

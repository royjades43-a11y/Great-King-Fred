#!/usr/bin/env python3
"""Build the voiceover + word-level timeline for a story.

For every segment in stories/<id>/script.json:
  1. Silent segments ("silent": true) get no voice, just "hold" seconds (chapter beats).
  2. If public/stories/<id>/vo-recorded/<segment>.wav exists (YOUR recording), use it.
  3. Otherwise synthesise a placeholder with Piper TTS into vo-ai/.
Every voiced segment is transcribed with Whisper to get per-word timestamps, so
captions and animation cues land exactly on the spoken word.
Writes src/generated/<id>.json.

Usage: python3 scripts/build_voice.py messi-pilot [--force]
"""
import argparse, json, subprocess, sys, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
_model = None

def duration(path: Path) -> float:
    with wave.open(str(path)) as w:
        return w.getnframes() / float(w.getframerate())

def words_for(path: Path):
    global _model
    import numpy as np
    from faster_whisper import WhisperModel
    if _model is None:
        _model = WhisperModel("base.en", device="cpu", compute_type="int8")
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    segs, _ = _model.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True, language="en")
    return [{"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)} for s in segs for w in s.words]

def _norm(t: str) -> str:
    return "".join(c for c in t.lower() if c.isalnum())

def align(text: str, heard: list) -> list:
    """Map Whisper timings onto the SCRIPT's words (keeps spelling of names/numbers).
    Matched words take Whisper's times; unmatched runs are interpolated."""
    import difflib
    toks = text.split()
    a, b = [_norm(t) for t in toks], [_norm(h["w"]) for h in heard]
    times = [None] * len(toks)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            h = heard[blk.b + k]; times[blk.a + k] = (h["s"], h["e"])
    end = heard[-1]["e"] if heard else 0.0
    i = 0
    while i < len(toks):
        if times[i] is None:
            j = i
            while j < len(toks) and times[j] is None: j += 1
            t0 = times[i - 1][1] if i > 0 else 0.0
            t1 = times[j][0] if j < len(toks) else end
            n = j - i
            for k in range(n):
                times[i + k] = (t0 + (t1 - t0) * k / n, t0 + (t1 - t0) * (k + 1) / n)
            i = j
        else:
            i += 1
    return [{"w": t, "s": round(s, 3), "e": round(e, 3)} for t, (s, e) in zip(toks, times)]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("story")
    ap.add_argument("--voice", default=str(ROOT / "voices" / "en_GB-alan-medium.onnx"))
    ap.add_argument("--force", action="store_true", help="re-synthesise AI placeholders")
    a = ap.parse_args()

    script = json.loads((ROOT / "stories" / a.story / "script.json").read_text())
    pub = ROOT / "public" / "stories" / a.story
    cache_p = ROOT / "src" / "generated" / f"{a.story}.words-cache.json"
    cache = json.loads(cache_p.read_text()) if cache_p.exists() else {}
    out = []
    for seg in script["segments"]:
        if seg.get("silent"):
            out.append({**seg, "audio": None, "voice": "silent", "duration": seg.get("hold", 3.0), "words": []})
            print(f"{seg['id']:<14} silent    {seg.get('hold', 3.0):5.1f}s")
            continue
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
        key = f"{src.relative_to(ROOT)}:{src.stat().st_mtime_ns}"
        if key not in cache:
            cache[key] = words_for(src)
        d = duration(src)
        out.append({**seg, "audio": str(src.relative_to(ROOT / "public")), "voice": kind,
                    "duration": round(d, 3), "words": align(seg["text"], cache[key])})
        print(f"{seg['id']:<14} {kind:<9} {d:5.1f}s  {len(cache[key])} words")

    script["segments"] = out
    dst = ROOT / "src" / "generated" / f"{a.story}.json"
    dst.write_text(json.dumps(script, indent=2))
    cache_p.write_text(json.dumps(cache))
    print(f"total: {sum(s['duration'] for s in out):.1f}s -> {dst.relative_to(ROOT)}")

if __name__ == "__main__":
    main()

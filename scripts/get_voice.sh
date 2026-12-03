#!/usr/bin/env bash
# Download the free Piper placeholder voice (~60 MB, not committed to git).
set -e
mkdir -p voices && cd voices
for f in en_GB-alan-medium.onnx en_GB-alan-medium.onnx.json; do
  [ -f "$f" ] || curl -sSL -o "$f" "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/alan/medium/$f"
done

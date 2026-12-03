#!/usr/bin/env bash
# Synthesises the placeholder sound kit with ffmpeg (100% original, no licensing).
# Swap public/audio/bed.wav for a track from YouTube Audio Library / Epidemic Sound later.
set -e
cd "$(dirname "$0")/../public/audio"
F="ffmpeg -loglevel error -y"
# whoosh: pink noise, band-limited, swelling in then cut
$F -f lavfi -i "anoisesrc=d=1.1:c=pink:a=0.9" -af "highpass=f=300,lowpass=f=4000,afade=t=in:d=0.85:curve=exp,afade=t=out:st=0.85:d=0.25,volume=0.9" whoosh.wav
# impact: sub boom + soft noise transient, long decay
$F -f lavfi -i "sine=f=46:d=3" -f lavfi -i "anoisesrc=d=3:c=brown:a=0.6" -filter_complex \
 "[0]volume='exp(-1.6*t)':eval=frame[a];[1]lowpass=f=700,volume='exp(-9*t)':eval=frame[b];[a][b]amix=inputs=2:normalize=0,aecho=0.8:0.7:120|260:0.35|0.2,volume=1.6" boom.wav
# single typewriter key
$F -f lavfi -i "anoisesrc=d=0.06:c=white:a=0.8" -af "highpass=f=1800,volume='exp(-70*t)':eval=frame,volume=0.7" key.wav
# pen scratch on paper
$F -f lavfi -i "anoisesrc=d=2.6:c=white:a=0.5" -af "bandpass=f=3200:w=1800,tremolo=f=9:d=0.8,afade=t=in:d=0.1,afade=t=out:st=2.3:d=0.3,volume=0.45" pen.wav
# rubber stamp thud
$F -f lavfi -i "sine=f=90:d=0.4" -f lavfi -i "anoisesrc=d=0.4:c=brown" -filter_complex "[0]volume='exp(-18*t)':eval=frame[a];[1]lowpass=f=900,volume='exp(-25*t)':eval=frame[b];[a][b]amix=inputs=2:normalize=0,volume=1.4" stamp.wav
# soft tick (calendar flips / counters)
$F -f lavfi -i "sine=f=1400:d=0.05" -af "volume='exp(-90*t)':eval=frame,volume=0.35" tick.wav
# music bed: dark A-minor drone with slow movement (120s, loops)
$F -f lavfi -i "sine=f=110:d=120" -f lavfi -i "sine=f=164.81:d=120" -f lavfi -i "sine=f=220:d=120" -f lavfi -i "sine=f=261.63:d=120" -f lavfi -i "anoisesrc=d=120:c=brown:a=0.3" -filter_complex \
 "[0]volume=0.5,tremolo=f=0.11:d=0.5[a];[1]volume=0.32,volume='0.75+0.25*sin(2*PI*0.07*t)':eval=frame[b];[2]volume=0.22,tremolo=f=0.13:d=0.6[c];[3]volume=0.12,volume='0.6+0.4*sin(2*PI*0.05*t)':eval=frame[d];[4]lowpass=f=220,volume=0.5[e];[a][b][c][d][e]amix=inputs=5:normalize=0,lowpass=f=1800,aecho=0.8:0.6:400|900:0.3|0.2,afade=t=in:d=3,volume=0.8" -b:a 160k bed.mp3
ls -la

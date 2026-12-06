#!/usr/bin/env bash
# Builds assets/footage/tim1..4.mp4 for scene 2 from the raw WhatsApp clips:
# trims the usable waving part, plays it forward then backward (boomerang)
# until it fills the 10 s scene, crops to the 442x1000 panel and drops audio.
set -e
SRC="../../Perkenalan Anggota"
OUT=assets/footage
mk() { # n file start end
  ffmpeg -v error -y -i "$SRC/$2" -an -filter_complex \
   "[0:v]trim=$3:$4,setpts=PTS-STARTPTS,fps=30,crop=ih*0.442:ih,scale=442:1000,setsar=1,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1,loop=loop=3:size=32767,trim=0:10.2,setpts=PTS-STARTPTS[v]" \
   -map "[v]" -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart "$OUT/tim$1.mp4"
}
mk 1 "WhatsApp Video 2026-12-05 at 20.40.27.mp4" 0.3 5.6
mk 2 "WhatsApp Video 2026-12-06 at 11.32.28.mp4" 0.5 4.2
mk 3 "WhatsApp Video 2026-12-06 at 11.52.58.mp4" 0.0 6.7
mk 4 "WhatsApp Video 2026-12-06 at 12.44.09.mp4" 0.8 5.1

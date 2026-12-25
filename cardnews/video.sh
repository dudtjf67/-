#!/bin/bash
# 카드 이미지 + 음악(cardnews/음악/NN.mp3) → 15초 릴스 영상
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p 릴스_영상
for img in 릴스_9x16/*.png; do
  name=$(basename "$img" .png)
  ffmpeg -nostdin -v error -y -loop 1 -framerate 30 -i "$img" -i "음악/${name%%-*}.mp3" -t 15 \
    -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "loudnorm=I=-14:TP=-1.5,apad,afade=t=out:st=14:d=1" \
    -c:v libx264 -preset medium -crf 18 -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -c:a aac -b:a 192k -ar 48000 -movflags +faststart "릴스_영상/$name.mp4"
  echo "$name 완료"
done

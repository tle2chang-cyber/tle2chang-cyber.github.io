#!/bin/zsh
# Nén Võ Lâm Cửu Mệnh Tập 3+ (đóng chữ DEMO như Tập 1–2) và 3 ads dọc cho web. Bỏ qua file đã có.
# Dùng: zsh tools/build-vlcm.sh
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; OUT="$ROOT/media"; WM="$ROOT/tools/demo-watermark.png"
CM="/Users/macbook/Documents/Riêng/CMplay"
X=(-c:v libx264 -preset medium -pix_fmt yuv420p -movflags +faststart)

ep() { # $1 = số tập, $2 = giây lấy ảnh bìa
  local in="$CM/ComfyRender_Outputs/VLCM_EP0$1_ComfyRender_1080p.mp4" s="ai-vlcm-$1"
  local f="[0:v][1:v]overlay,scale=-2"
  [[ -f "$OUT/video/$s.mp4" ]] || ffmpeg -nostdin -loglevel error -y -i "$in" -i "$WM" -filter_complex "$f:720[v]" -map "[v]" -map 0:a \
    $X -crf 23 -maxrate 1800k -bufsize 3600k -c:a aac -b:a 128k -ac 2 "$OUT/video/$s.mp4"
  [[ -f "$OUT/preview/$s.mp4" ]] || ffmpeg -nostdin -loglevel error -y -ss $2 -t 6 -i "$in" -i "$WM" -filter_complex "$f:480[v]" -map "[v]" -an \
    $X -crf 25 -maxrate 900k -bufsize 1800k "$OUT/preview/$s.mp4"
  [[ -f "$OUT/poster/$s.jpg" ]] || ffmpeg -nostdin -loglevel error -y -ss $2 -i "$in" -frames:v 1 -vf "scale=-2:720" -q:v 4 "$OUT/poster/$s.jpg"
  echo "✓ $s"
}
ad() { # $1 = file, $2 = slug — nguồn 480x854, giữ nguyên kích thước
  local in="$CM/ADS Dở hơi/Gen/Cốt Truyện/$1" s="$2"
  [[ -f "$OUT/video/$s.mp4" ]] || ffmpeg -nostdin -loglevel error -y -i "$in" $X -crf 21 -c:a aac -b:a 128k -ac 2 "$OUT/video/$s.mp4"
  [[ -f "$OUT/preview/$s.mp4" ]] || ffmpeg -nostdin -loglevel error -y -ss 1 -t 6 -i "$in" -an $X -crf 25 "$OUT/preview/$s.mp4"
  [[ -f "$OUT/poster/$s.jpg" ]] || ffmpeg -nostdin -loglevel error -y -ss 1.05 -i "$in" -frames:v 1 -q:v 3 "$OUT/poster/$s.jpg"
  echo "✓ $s"
}
ep 3 4.6; ep 4 25; ep 5 5.6; ep 6 76; ep 7 6.2
ad "Ad01_Concept1_4KenTrung_LamPhong_15s_Comfy.mp4" ai-ads-1
ad "Ad02_Concept2_v2_XitNuoc_LamPhong_15s_Comfy.mp4" ai-ads-2
ad "Ad03_Concept3_MayGiaTocNgoc_LamPhong_15s_Comfy.mp4" ai-ads-3

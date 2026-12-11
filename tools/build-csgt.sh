#!/bin/zsh
# Nén Series CSGT (ổ KINGSTON) cho web: 720p, tối đa ~900kbps để cả repo < 1GB
# Dùng: zsh tools/build-csgt.sh   (bỏ qua file đã có)
A="/Volumes/KINGSTON/BCA/00_XUAT_VIDEO_FINAL_0612"
B="${A}_TOI"
OUT="$(cd "$(dirname "$0")/.." && pwd)/media"

vid() { # $1 = file gốc, $2 = slug
  local in="$1" s="$2"
  [[ -f "$in" ]] || { echo "✗ thiếu $in"; return 1; }
  local dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
  if [[ ! -f "$OUT/video/$s.mp4" ]]; then
    ffmpeg -nostdin -loglevel error -y -i "$in" -vf "scale=-2:720" \
      -c:v libx264 -preset medium -crf 26 -maxrate 850k -bufsize 1700k -profile:v high -pix_fmt yuv420p \
      -c:a aac -b:a 96k -ac 2 -movflags +faststart "$OUT/video/$s.part.mp4" \
      && mv "$OUT/video/$s.part.mp4" "$OUT/video/$s.mp4" || return 1
  fi
  [[ -f "$OUT/preview/$s.mp4" ]] || ffmpeg -nostdin -loglevel error -y -ss $(echo "$dur*0.25" | bc -l) -t 6 -i "$in" -an \
    -vf "scale=-2:480" -c:v h264_videotoolbox -b:v 900k -pix_fmt yuv420p -movflags +faststart "$OUT/preview/$s.mp4"
  [[ -f "$OUT/poster/$s.jpg" ]] || ffmpeg -nostdin -loglevel error -y -ss 3 -i "$in" -frames:v 1 \
    -vf "scale=-2:720" -q:v 4 "$OUT/poster/$s.jpg"
  echo "✓ $s $(du -h "$OUT/video/$s.mp4" | cut -f1)"
}

vid "$B/T02_TranhVuotCaoToc_v05.mp4"       csgt-t02
vid "$B/T12_SuDungDen_v03.mp4"             csgt-t12
vid "$B/Tập 14_MASTER.mp4"                 csgt-t14
vid "$B/T16_GiaoXe_v20.mp4"                csgt-t16
vid "$B/T17_HangGPLX_v07.mp4"              csgt-t17
vid "$B/T18_ThoiGianLaiXe_v22.mp4"         csgt-t18
vid "$B/T19_NguoiNuocNgoai_v08.mp4"        csgt-t19
vid "$B/T20_VanHoaGT_v21.mp4"              csgt-t20
vid "$B/T21_DuongThuy_v16.mp4"             csgt-t21
vid "$B/T22_CameraAI_v07.mp4"              csgt-t22
vid "$B/T23_DungDoXe_v17.mp4"              csgt-t23
vid "$B/T24_BaoHieu_v16.mp4"               csgt-t24
vid "$B/T26_DiemMu_v18.mp4"                csgt-t26
vid "$B/T27_DangKyXe_v09.mp4"              csgt-t27
vid "$A/T28_DuongNgangDuongSat_v04.mp4"    csgt-t28
echo "XONG"; du -sh "$OUT"

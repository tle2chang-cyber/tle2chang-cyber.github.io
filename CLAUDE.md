# Portfolio web — ghi chú cho Claude

Web portfolio video production, phong cách apple.com, HTML/CSS/JS thuần (không build), sẽ host trên GitHub Pages + tên miền riêng.

- Nội dung (tên, email, mạng xã hội, danh sách video/ảnh): `data.js`
- Giao diện: `index.html`, `styles.css`, `app.js`
- Media web đã nén ở `media/` (video 720p, preview 6s, poster, ảnh 1800px, `reel.mp4` cho hero)
- Video/ảnh gốc 4K nằm ở thư mục cha `../` (Port chuẩn) — KHÔNG đưa lên git, không xoá
- Nén media mới: `zsh tools/build-media.sh "/Users/macbook/Documents/Riêng/Port chuẩn"` (bỏ qua file đã có)
- Xem thử: `python3 -m http.server 8000` (có sẵn trong `.claude/launch.json`)
- Giới hạn GitHub Pages: mỗi file < 100MB, cả repo < 1GB
- Series CSGT (15 tập, `csgt-tXX`): nén bằng `zsh tools/build-csgt.sh` (nguồn trên ổ KINGSTON). Thay bản mới: xoá file cũ trong `media/` rồi chạy lại. 
- Võ Lâm Cửu Mệnh (`ai-vlcm-N`) + ads dọc (`ai-ads-N`): `zsh tools/build-vlcm.sh`, nguồn `CMplay/ComfyRender_Outputs` và `CMplay/ADS Dở hơi`; các tập đóng chữ DEMO mờ như quy ước thư mục `Gửi website`.
- `media/` đã ~835MB (16/12/2026), sắp chạm 1GB.
- Hướng dẫn deploy + tên miền: `README.md`

## Trạng thái
- Đang chạy: https://tle2chang-cyber.github.io (repo tle2chang-cyber/tle2chang-cyber.github.io, GitHub Pages từ nhánh main, gh đã đăng nhập).
- Cập nhật web: sửa file → `zsh tools/publish.sh "mô tả"` (gắn ?v= mới cho css/js để tránh cache, commit, push) → Pages build lại sau ~1 phút.
- Chưa có: link mạng xã hội (socials trong data.js đang trống, phần này tự ẩn).
- Không dùng tên miền riêng (người dùng không cần).
- Người dùng nói tiếng Việt.

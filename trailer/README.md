# Trailer điện ảnh của Hẻm 7 Avenjer

Trailer dài 52,5 giây, 24 hình/giây. Hẻm được dựng thành phim trường 3D, nhân vật pixel của game được đắp nổi rồi quay bằng Chrome trên card đồ hoạ. Nhạc phối từ nhạc cụ thật, có đàn tranh, theo motif gốc của game.

Bản chính lồng tiếng Anh kiểu trailer Hollywood, phụ đề tiếng Việt. Bản lồng tiếng Việt có đuôi `-tieng-viet`.

## Dựng lại

Cần Node.js, Chrome, ffmpeg và Python có numpy, scipy, librosa, soundfile.

```powershell
python trailer/samples.py D:/mau-nhac
python trailer/score.py D:/mau-nhac/samples trailer/giong-en tieng.wav đường-dẫn-ffmpeg en
node trailer/render.cjs đường-dẫn-ffmpeg film ngang.mp4 0 52.5 --size=1920x804 --n=24 --thoai=en
node trailer/render.cjs đường-dẫn-ffmpeg film doc.mp4 0 52.5 --size=1080x1920 --n=20 --thoai=en
```

Muốn bản lồng tiếng Việt, bỏ `en` và `--thoai=en`, đổi `trailer/giong-en` thành `trailer/giong`. Ghép hình với tiếng, bản ngang thêm viền đen cho đủ 1920 × 1080 (bản dọc bỏ phần `-vf`):

```powershell
ffmpeg -i ngang.mp4 -i tieng.wav -map 0:v -map 1:a -vf "pad=1920:1080:0:138:black" -c:v libx264 -crf 20 -maxrate 18M -bufsize 36M -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart hem7-trailer-dien-anh.mp4
```

Muốn xem nhanh vài khung, dùng `render.cjs <ffmpeg> still 8.5,21,45.7 thu.png`.

## Các tệp

- `film.js`: 17 phân cảnh, ống kính, chữ trên màn hình.
- `set.js`: con hẻm, nhân vật, mưa, khói, tia lửa, đèn.
- `stage.js`: máy quay ảo, nhòe chuyển động, xóa phông, chỉnh màu.
- `dialog-en.json`, `dialog.json`: lời thoại và thời điểm của bản Anh và bản Việt. Hình và tiếng cùng đọc tệp này.
- `score.py`: nhạc, tiếng động, trộn thoại.
- `voice-en.py`: tạo thoại tiếng Anh bằng Kokoro, bản đọc nằm trong `giong-en/`.
- `voice.py`: tạo thoại tiếng Việt bằng VieNeu-TTS chạy trên máy. `giong/` chứa bản đọc đã chọn.
- `check-audio.py`: cho Whisper chép lại lời thoại trong bản trộn.

## Nguồn mở

- [three.js](https://github.com/mrdoob/three.js), giấy phép MIT.
- [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE) và [VCSL](https://github.com/sgossner/VCSL) của Versilian Studios, CC0.
- [Kokoro](https://github.com/hexgrad/kokoro) và [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) cho giọng tiếng Anh.
- Phông Saira Extra Condensed và Be Vietnam Pro từ [Google Fonts](https://github.com/google/fonts), OFL.
- VieNeu-TTS, bộ SDK theo Apache 2.0. Chưa kiểm giấy phép riêng của từng giọng có sẵn, cần xem lại trước khi dùng cho quảng cáo trả tiền.

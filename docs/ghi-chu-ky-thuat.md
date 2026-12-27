# Handoff · Hẻm 7 Avenjer

Xem [README.md](../README.md) để nắm tổng quan. Tệp này ghi chi tiết kỹ thuật cho người làm tiếp.

## Trạng thái hiện tại

Game có tám truyện chơi được (bảy truyện và bản gốc), mỗi truyện gồm bốn màn. Truyện mới nhất là Nếu bà cầm búa. Giao diện dùng canvas pixel RGBA 32-bit, 360 × 640, khung dọc 9:16. Mỗi truyện có nhạc nền riêng theo màn, chạy từ màn chờ khi trình duyệt cho phép âm thanh. Cảnh cao trào có thể lưu PNG 1080 × 1920, album mở sau khi thắng, có xưởng poster và khung hình tự giữ lại lúc hợp lực. Hiệu ứng phố song song, nhân vật và đạo cụ được vẽ bằng mã nguồn trong dự án.

Bản phát hành là một tệp `dist/index.html`, mở sẵn Nếu bà cầm búa. `tests/fixtures/ban-goc.html` là bản cũ dùng để đối chiếu nhạc, đừng xoá.

## Chạy và dựng

```powershell
npm run build           # tạo dist/
npm run dev             # xem thử tại http://localhost:5173, tải lại trang là dựng lại
npm run dev -- --lan    # cho điện thoại cùng Wi-Fi vào chơi thử
```

Trang nhúng toàn bộ mã nên mở bằng trình duyệt là chạy, không cần máy chủ hay mạng.

Mỗi lần đẩy lên nhánh main, GitHub Actions chạy kiểm tra rồi đưa game lên https://huytaicdt-bit.github.io/hem7/. Bước này đặt biến `SITE_URL` để link chia sẻ có ảnh bìa `chia-se.jpg`. Icon và tệp cài lên màn hình chính nằm trong `web/static/`.

Mở sẵn một truyện bằng `?truyen=1` đến `?truyen=7`, hoặc `?truyen=goc`. Số này là số người chơi thấy, `web/start.js` đổi sang số trong mã.

## Hiệu ứng và bản xem thử

`src/ui/memes.js` quản lý các hoạt cảnh, lời thoại và âm thanh phản ứng. Sau khi sửa, chạy `npm run build` để cập nhật cả game và `dist/xem-meme.html`. Trang xem thử dùng khung `web/xem-meme.html`. Kiểm tra nhanh bằng `node tests/memes.cjs` hoặc chạy toàn bộ như trên.

## Mã nguồn

Thứ tự ghép tệp được khai báo trong src/manifest.cjs.

- src/core/engine.js xử lý canvas, điểm ảnh, âm thanh, thời gian và sự kiện.
- src/art/bots.js giữ sprite bot và Vua Mất Sóng, lấy hình từ h6av2.html.
- src/art/atlas.js định nghĩa sprite nhân vật đứng yên và đạo cụ.
- src/art/heroes.js vẽ chín dáng chạy, đánh, nhảy của từng người, Vua Hết Pin và máy cũ.
- src/art/cinema.js dựng cảnh kiểu trailer, dùng cho đoạn mở màn và trailer.
- src/art/city.js vẽ thành phố, bầu trời và vết nứt giữa hai thế giới.
- src/stories/stories.js giữ năm truyện và nội dung thoại.
- src/stories/classic.js giữ nội dung bản gốc.
- src/stories/finale.js giữ truyện Ngày Hết Pin, src/stories/neu.js giữ truyện Nếu bà cầm búa.
- src/ui/poster.js là xưởng poster.
- trailer/pixel.cjs dựng trailer pixel 49,92 giây, gồm cả nhạc. Cần ffmpeg.
- src/art/art.js vẽ màn hình, cảnh thoại và 22 khung ảnh chia sẻ.
- src/ui/interface.js vẽ menu, HUD, album và điều khiển bằng pixel.
- src/game/game.js xử lý màn chơi, địch, vũ khí, trùm và chiến thắng.
- src/core/player.js nối canvas với bàn phím, cảm ứng và audio.

Số truyện trong mã: 1–5 là năm truyện đầu, 6 là bản gốc, 7 là Ngày Hết Pin, 8 là Nếu bà cầm búa. Người chơi thấy hai truyện này mang số 06 và 07, nhờ mảng order trong interface.js. Đừng đổi số trong mã vì kỷ lục của người chơi lưu theo số đó.

Sửa nguồn trong src/, rồi chạy npm run build. Không sửa trong dist/ vì lần dựng sau sẽ ghi đè.

## Điều khiển

Di chuyển bằng phím mũi tên hoặc A/D, hoặc kéo ngang nửa dưới màn hình. Space đổi nhân vật; phím 1–4 chọn nhân vật nhanh. Chạm nửa trên để đổi hoặc tiếp thoại. F bỏ cảnh, Esc/P tạm dừng, M bật tắt tiếng. S lưu khung hiện tại. Trong cảnh được đánh dấu, nút Lưu ảnh tạo PNG. Sau khi thắng, chọn Khoảnh khắc của bạn hoặc Xem lại ảnh; ở menu đã hoàn thành, G mở album. O mở xưởng poster.

## Kiểm tra

```powershell
npm test
```

npm test dựng lại game rồi chạy song song 16 phần, mất khoảng hai phút. Muốn chạy riêng một truyện, thêm --only=7 vào tests/stories.cjs hoặc tests/player.cjs. Bài chạy toàn phần kiểm tra 28 lượt và các điểm chơi lại. Bài player giả lập input, audio và tải ảnh. Bài audio so mẫu PCM màn đầu với bản cũ. Bài easy mô phỏng 280 màn với cách chơi kéo ngang thưa và kiểm tra lá chắn một lần. Đây là kiểm tra bằng mô phỏng, chưa đo trình duyệt và cảm ứng trên thiết bị thật.

## Hiện vật

Các tệp dưới đây nằm trong `archive/`, chỉ có trên máy và không vào git, nên cần sao lưu riêng.

- hem7-trailer-dien-anh.mp4 (1920 × 1080) và hem7-trailer-dien-anh-doc.mp4 (1080 × 1920) là trailer điện ảnh 52,5 giây, lồng tiếng Anh, phụ đề Việt. Đuôi -tieng-viet là bản lồng tiếng Việt. Cách dựng nằm trong trailer/README.md.
- hem7-trailer-50s.mp4 là trailer pixel bản trước. Dựng lại bằng trailer/pixel.cjs, tệp ra nằm trong trailer/out/.
- Các tệp ZIP là gói phát hành và bộ ảnh của những bản trước. hem7-22-anh.zip chứa 22 ảnh PNG dọc.
- ban-dung-cu/ giữ tám trang HTML của cấu trúc cũ.
- game.js, h6av2.html, ref.mp4 và nghe-thu-4-man.wav là tài liệu tham khảo.

Ảnh bìa và ảnh xem trước nằm trong docs/images/.

Sau khi sửa nguồn, chạy npm test. Kho nằm trên GitHub, nhánh main. GitHub Actions chạy lại npm test mỗi lần đẩy mã.

## Hướng tiếp tục

Mở game ở trình duyệt máy tính và điện thoại dọc để kiểm tra cảm giác điều khiển, âm lượng màn chờ, nút chụp và chuyển ảnh album. Chính sách autoplay của trình duyệt có thể cần thao tác đầu tiên để khởi chạy Web Audio. Không có thao tác đăng ảnh tự động.

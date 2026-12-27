# Handoff · Hẻm 7 Avenjer

Xem [README.md](README.md) để nắm tổng quan. Tệp này ghi chi tiết kỹ thuật cho người làm tiếp.

## Trạng thái hiện tại

Game có bảy truyện chơi được (sáu truyện và bản gốc), mỗi truyện gồm bốn màn. Truyện mới nhất là Ngày Hết Pin. Giao diện dùng canvas pixel RGBA 32-bit, 360 × 640, khung dọc 9:16. Mỗi truyện có nhạc nền riêng theo màn, chạy từ màn chờ khi trình duyệt cho phép âm thanh. Cảnh cao trào có thể lưu PNG 1080 × 1920, album mở sau khi thắng, có xưởng poster và khung hình tự giữ lại lúc hợp lực. Hiệu ứng phố song song, nhân vật và đạo cụ được vẽ bằng mã nguồn trong dự án.

Phiên bản HTML tự chạy gồm index.html (mở sẵn Ngày Hết Pin), sáu tệp trong phien-ban và hem7avenfer.html cho bản gốc. legacy/hem7avenfer.html là bản cũ dùng đối chiếu nhạc. Tệp game.js ở thư mục gốc là hiện vật lịch sử, không tham gia dựng bản mới.

## Chạy và dựng

Mở index.html trong trình duyệt. Không cần máy chủ. Để dựng lại bản HTML từ nguồn:

```powershell
node series/build.cjs
```

Lệnh này tạo lại trang chủ, sáu truyện độc lập và bản gốc. Mọi trang nhúng mã để chạy ngoại tuyến.

## Hiệu ứng và bản xem thử

`series/memes.js` quản lý các hoạt cảnh, lời thoại và âm thanh phản ứng. Sau khi sửa, chạy `node series/build.cjs` để cập nhật cả game và `xem-meme.html`. Trang xem thử dùng khung `series/meme-preview.html`. Kiểm tra nhanh bằng `node series/test-memes.cjs` hoặc chạy toàn bộ như trên.

## Mã nguồn

Thứ tự ghép tệp được khai báo trong series/build.cjs.

- series/engine.js xử lý canvas, điểm ảnh, âm thanh, thời gian và sự kiện.
- series/bots.js giữ sprite bot và Vua Mất Sóng, lấy hình từ h6av2.html.
- series/atlas.js định nghĩa sprite nhân vật đứng yên và đạo cụ.
- series/heroes.js vẽ chín dáng chạy, đánh, nhảy của từng người, Vua Hết Pin và máy cũ.
- series/cinema.js dựng cảnh kiểu trailer, dùng cho đoạn mở màn và trailer.
- series/city.js vẽ thành phố, bầu trời và vết nứt giữa hai thế giới.
- series/stories.js giữ năm truyện và nội dung thoại.
- series/classic.js giữ nội dung bản gốc.
- series/finale.js giữ truyện Ngày Hết Pin.
- series/poster.js là xưởng poster.
- series/trailer.cjs dựng trailer pixel 49,92 giây, gồm cả nhạc. Cần ffmpeg.
- series/art.js vẽ màn hình, cảnh thoại và 22 khung ảnh chia sẻ.
- series/interface.js vẽ menu, HUD, album và điều khiển bằng pixel.
- series/game.js xử lý màn chơi, địch, vũ khí, trùm và chiến thắng.
- series/player.js nối canvas với bàn phím, cảm ứng và audio.

Số truyện trong mã: 1–5 là năm truyện đầu, 6 là bản gốc, 7 là Ngày Hết Pin. Người chơi thấy Ngày Hết Pin mang số 06, nhờ mảng order trong interface.js. Đừng đổi số trong mã vì kỷ lục của người chơi lưu theo số đó.

Sửa nguồn trong series/, rồi chạy node series/build.cjs để cập nhật HTML phát hành. Không sửa từng trang HTML riêng vì lần dựng tiếp theo sẽ ghi đè.

## Điều khiển

Di chuyển bằng phím mũi tên hoặc A/D, hoặc kéo ngang nửa dưới màn hình. Space đổi nhân vật; phím 1–4 chọn nhân vật nhanh. Chạm nửa trên để đổi hoặc tiếp thoại. F bỏ cảnh, Esc/P tạm dừng, M bật tắt tiếng. S lưu khung hiện tại. Trong cảnh được đánh dấu, nút Lưu ảnh tạo PNG. Sau khi thắng, chọn Khoảnh khắc của bạn hoặc Xem lại ảnh; ở menu đã hoàn thành, G mở album. O mở xưởng poster.

## Kiểm tra

```powershell
node series/build.cjs
node series/test-all.cjs
```

test-all.cjs chạy song song 16 phần, mất hơn một phút. Muốn chạy riêng một truyện, thêm --only=7 vào test.cjs hoặc test-player.cjs. Bài chạy toàn phần kiểm tra 28 lượt và các điểm chơi lại. Bài player giả lập input, audio và tải ảnh. Bài audio so mẫu PCM màn đầu với bản cũ. Bài easy mô phỏng 280 màn với cách chơi kéo ngang thưa và kiểm tra lá chắn một lần. Đây là kiểm tra bằng mô phỏng, chưa đo trình duyệt và cảm ứng trên thiết bị thật.

## Phát hành và hiện vật

- hem7-6-truyen.zip chứa HTML, mã nguồn, tài liệu và ảnh xem trước.
- hem7-22-anh.zip chứa 22 ảnh PNG dọc. Tên tệp đánh số theo truyện và ảnh, bản gốc có chữ ban-goc.
- hem7-trailer-dien-anh.mp4 (1920 × 1080) và hem7-trailer-dien-anh-doc.mp4 (1080 × 1920) là trailer điện ảnh 52,5 giây, 24 hình/giây, lồng tiếng Anh, phụ đề Việt. Hai tệp có đuôi -tieng-viet là bản lồng tiếng Việt. hem7-trailer-dien-anh-bia.png là ảnh bìa. Mã và cách dựng nằm trong trailer/, xem trailer/README.md.
- hem7-trailer-50s.mp4 là trailer pixel bản trước, dọc 1080 × 1920, 30 hình/giây. hem7-trailer-bia.png là ảnh bìa.
- hem7-5-truyen.zip và hem7-18-anh.zip là gói của bản trước, giữ lại để đối chiếu.
- ref.mp4 và h6av2.html là tài liệu tham khảo, không đưa vào gói phát hành.
- man-hinh-bat-dau.png và xem-thu-32bit.png là ảnh xem trước trong workspace.
- HUONG-DAN-CHOI.md ghi điều khiển và cách chơi cho người chơi.
- MO-TA-GAME.md và REVIEW-VA-5-KICH-BAN-HEM-7.md ghi mô tả và nội dung phát triển trước đó.

Sau khi sửa nguồn, dựng lại trang, chạy các bài kiểm tra liên quan, cập nhật ZIP nếu cần. ZIP ảnh chỉ cần dựng lại khi khung ảnh thay đổi. Git dùng nhánh master, chưa có remote. Tệp .gitignore bỏ qua mọi video .mp4 và hem7-6-truyen.zip vì quá nặng, nên cần sao lưu riêng.

## Hướng tiếp tục

Mở game ở trình duyệt máy tính và điện thoại dọc để kiểm tra cảm giác điều khiển, âm lượng màn chờ, nút chụp và chuyển ảnh album. Chính sách autoplay của trình duyệt có thể cần thao tác đầu tiên để khởi chạy Web Audio. Kiểm tra các trang HTML sau mỗi lần build và tạo lại các ZIP tương ứng trước khi phát hành. Không có thao tác đăng ảnh tự động.

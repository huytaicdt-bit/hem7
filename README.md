# Hẻm 7 Avenjer

### ▶ [Chơi ngay trên trình duyệt](https://huytaicdt-bit.github.io/hem7/)

Miễn phí, không cần cài đặt, chơi được trên điện thoại và máy tính.

Game hành động pixel art chạy trên trình duyệt. Bà Tư ném dép, Cô Ba bán xôi, Chú Sáu xe ôm và Ông Chín bảo vệ cùng nhau cứu con hẻm khỏi mất sóng, hết pin và hoá đơn tiền mạng. Game có bảy truyện và một bản gốc, mỗi truyện bốn màn, chơi được trên máy tính và điện thoại dọc.

[![Cả Hẻm 7 bước ra giữa mưa](docs/images/hem7-trailer-dien-anh-bia.png)](https://huytaicdt-bit.github.io/hem7/)

## Chọn truyện

| Truyện | Manh mối đầu tiên |
|---|---|
| [01 · Ông Chín, hết ca rồi!](https://huytaicdt-bit.github.io/hem7/?truyen=1) | Ai bấm Chơi lại lần thứ 99? |
| [02 · Hẻm 7 đụng Hẻm 7](https://huytaicdt-bit.github.io/hem7/?truyen=2) | Cả hai chiếc dép đều là dép trái. |
| [03 · Còn một người đang xem](https://huytaicdt-bit.github.io/hem7/?truyen=3) | Người xem tăng vọt sau một cú đập dép. |
| [04 · Ai hốt ba trăm ngàn?](https://huytaicdt-bit.github.io/hem7/?truyen=4) | Nhìn kỹ hạt mưa trong camera. |
| [05 · Nhà mình hồi đó](https://huytaicdt-bit.github.io/hem7/?truyen=5) | Căn nhà đã dỡ mười năm vẫn phát Wi-Fi. |
| [06 · Ngày Hết Pin](https://huytaicdt-bit.github.io/hem7/?truyen=6) | Cả hẻm còn đúng 1% pin. Ai đang giữ ổ cắm? |
| [07 · Nếu bà cầm búa](https://huytaicdt-bit.github.io/hem7/?truyen=7) **(mới)** | Trùm đỡ búa bằng hai ngón tay. Vậy hắn sợ gì? |
| [Bản gốc · Ngày Mất Sóng](https://huytaicdt-bit.github.io/hem7/?truyen=goc) | Ai đã tắt Wi-Fi của Bà Tư? |

## Tự dựng trên máy

Cần [Node.js](https://nodejs.org) 20 trở lên. Dự án không dùng gói npm nào, nên không phải chạy `npm install`.

```powershell
npm run build
```

Sau đó mở `dist/index.html` bằng trình duyệt. Tệp này tự chạy, không cần máy chủ hay mạng. Thêm `?truyen=3` vào sau link để mở sẵn truyện 3, `?truyen=goc` để mở bản gốc. `dist/xem-meme.html` là trang xem thử 20 meme.

Cách điều khiển, danh sách truyện, album ảnh và xưởng poster nằm trong [hướng dẫn chơi](docs/huong-dan-choi.md).

## Android

Chạy `npm run apk` với Node.js 20.15+ hoặc 22.2+, JDK 21 và Android SDK có Platform 36 cùng Build Tools 36.0.0. Đặt `ANDROID_HOME` trỏ tới SDK hoặc thêm `adb` vào PATH.

Tệp `android/build/Hem7-Avenjer.apk` dùng khóa debug của máy để cài thử trên Android 10 trở lên. Game chạy dọc, chơi ngoại tuyến và lưu ảnh vào `Pictures/Hem7`.

Mở `android/icon.html` để xem icon 07 Hoàng hôn của Bà Tư vẽ từ `src/art/atlas.js`. Sau khi chỉnh, chạy `npm run icon` để xuất `android/res/drawable-nodpi/hero.png` rồi chạy `npm run apk`. Lệnh xuất icon dùng Chrome, Edge hoặc Chromium. Có thể đặt `CHROME_PATH` trỏ tới trình duyệt.

Xem cả 10 mẫu trong `android/icon-gallery.html` hoặc chạy `npm run icon -- --gallery` để xuất các mẫu vào `android/icons/`.

## Các lệnh

| Lệnh | Việc |
|---|---|
| `npm run dev` | Xem thử tại http://localhost:5173, tải lại trang là thấy mã mới |
| `npm run dev -- --lan` | Như trên, cho cả điện thoại cùng Wi-Fi vào chơi thử |
| `npm run build` | Dựng game vào `dist/` |
| `npm run video -- tat-ca` | Dựng loạt video ngắn vào `video/out/` |
| `npm test` | Dựng rồi chạy toàn bộ kiểm tra, khoảng hai phút |

Khi chỉ sửa một truyện, kiểm nhanh bằng `node tests/stories.cjs --full --only=7` sau khi dựng.

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/core/` | `engine.js` (khung hình, âm thanh, thời gian), `player.js` (bàn phím, cảm ứng, phát tiếng) |
| `src/game/` | Luật chơi, địch, trùm |
| `src/stories/` | Lời thoại: `stories.js` (01–05), `finale.js` (06), `neu.js` (07), `classic.js` (bản gốc) |
| `src/art/` | Nhân vật và bot (`atlas.js`, `heroes.js`, `bots.js`, khách mời `khach.js`), cảnh vẽ (`art.js`, `city.js`, `cinema.js`) |
| `src/ui/` | Menu và album (`interface.js`), xưởng poster (`poster.js`), hiệu ứng ăn mừng (`memes.js`) |
| `src/manifest.cjs` | Thứ tự ghép các tệp mã |
| `web/` | Khung trang HTML, `start.js` chọn truyện mở sẵn theo link, `static/` chứa icon, ảnh chia sẻ và tệp cài lên điện thoại |
| `scripts/` | Dựng game và xem thử |
| `tests/` | Các bài kiểm tra, `fixtures/` giữ bản cũ để đối chiếu nhạc |
| `trailer/` | Trailer điện ảnh và trailer pixel (`pixel.cjs`) |
| `video/` | Loạt video ngắn cho TikTok và Shorts, xem [cẩm nang](docs/video-ngan.md) |
| `docs/` | Tài liệu và ảnh |
| `dist/`, `archive/` | Bản dựng và tệp cũ, chỉ có trên máy, không vào git |

Toàn bộ hình được vẽ bằng mã lên khung 360 × 640, màu RGBA 32-bit. Nhạc và tiếng động cũng được tổng hợp bằng mã. Vì vậy game chỉ nặng khoảng 250 KB và chạy được khi không có mạng.

### Những điều dễ vấp

- **Số truyện trong mã khác số người chơi thấy.** Trong mã, 6 là bản gốc, 7 là Ngày Hết Pin và 8 là Nếu bà cầm búa, còn trên màn hình hai truyện sau mang số 06 và 07. Đừng đổi số trong mã, vì kỷ lục của người chơi lưu theo số đó.
- **Nhạc màn đầu phải giữ nguyên từng mẫu.** `tests/audio.cjs` so nhạc với `tests/fixtures/ban-goc.html`, nên đừng xoá tệp này.
- **Thêm tệp mã mới** thì phải khai báo trong `src/manifest.cjs`.
- **Đừng sửa trong `dist/`**, vì lần dựng sau sẽ ghi đè.

## Trailer

| Tệp | Nội dung |
|---|---|
| `hem7-trailer-dien-anh.mp4` | Bản chính, ngang 1920 × 1080, tiếng Anh, phụ đề Việt |
| `hem7-trailer-dien-anh-doc.mp4` | Bản dọc 1080 × 1920, tiếng Anh, phụ đề Việt |
| `hem7-trailer-dien-anh-tieng-viet.mp4`, `hem7-trailer-dien-anh-doc-tieng-viet.mp4` | Hai bản lồng tiếng Việt |
| `hem7-trailer-50s.mp4` | Trailer pixel 50 giây bản trước |

**Các video này không nằm trong git** vì quá nặng. Chúng nằm trong `archive/` trên máy, hãy sao lưu riêng. Cách dựng lại nằm trong [trailer/README.md](trailer/README.md).

## Trước khi phát hành

- Chơi thử trên điện thoại thật. Các bài kiểm tra chỉ mô phỏng, chưa đo cảm giác chạm, tốc độ và âm thanh trên máy thật.
- Cân nhắc cái tên. "Avenjer" đọc gần tên thương hiệu của Marvel, có thể bị khiếu nại khi đăng hoặc bật kiếm tiền.
- Kiểm tra giấy phép từng giọng VieNeu trước khi dùng bản lồng tiếng Việt để quảng cáo.

## Tài liệu khác

- [Hướng dẫn chơi](docs/huong-dan-choi.md)
- [Mô tả game](docs/mo-ta-game.md): nhân vật và cốt truyện của bản gốc.
- [Nhận xét bản gốc và kịch bản năm truyện đầu](docs/review-va-5-kich-ban.md)
- [Ghi chú kỹ thuật](docs/ghi-chu-ky-thuat.md) để người sau làm tiếp.
- [trailer/README.md](trailer/README.md): cách dựng trailer điện ảnh và các nguồn mở đã dùng.

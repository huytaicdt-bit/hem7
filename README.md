# Hẻm 7 Avenjer

Game hành động pixel art chạy trên trình duyệt. Bà Tư ném dép, Cô Ba bán xôi, Chú Sáu xe ôm và Ông Chín bảo vệ cùng nhau cứu con hẻm khỏi mất sóng, hết pin và hoá đơn tiền mạng. Game có sáu truyện và một bản gốc, mỗi truyện bốn màn, chơi được trên máy tính và điện thoại dọc.

![Cả Hẻm 7 bước ra giữa mưa](hem7-trailer-dien-anh-bia.png)

## Chơi ngay

[Xem thử 20 meme](xem-meme.html) để chọn, tua hoặc bật tiếng từng hoạt cảnh. Trang này chạy ngoại tuyến và được tạo cùng game bằng `node series/build.cjs`.

Mở [index.html](index.html) bằng trình duyệt. Game không cần cài đặt, máy chủ hay mạng.

Cách điều khiển, danh sách truyện, album ảnh và xưởng poster nằm trong [HUONG-DAN-CHOI.md](HUONG-DAN-CHOI.md).

## Sửa và dựng lại

Chỉ cần Node.js (đã chạy với bản 20). Dự án không dùng gói npm nào.

```powershell
node series/build.cjs
node series/test-all.cjs
```

1. Sửa mã trong `series/`. Đừng sửa thẳng các tệp HTML, vì lần dựng sau sẽ ghi đè.
2. `build.cjs` ghép mã thành tám tệp HTML tự chạy.
3. `test-all.cjs` chạy toàn bộ kiểm tra, mất hơn một phút.

Khi chỉ sửa một truyện, kiểm nhanh bằng `node series/test.cjs --full --only=7`.

## Dự án hoạt động thế nào

```mermaid
flowchart LR
  A["series/*.js<br/>mã, hình, nhạc, lời thoại"] --> B["series/build.cjs"]
  B --> C["index.html<br/>phien-ban/*.html<br/>hem7avenfer.html"]
  A --> D["series/trailer.cjs"] --> E["Trailer pixel 50 giây"]
  A --> F["trailer/<br/>phim trường 3D, nhạc, lồng tiếng"] --> G["Trailer điện ảnh 52,5 giây"]
```

Toàn bộ hình được vẽ bằng mã lên khung 360 × 640, màu RGBA 32-bit. Nhạc và tiếng động cũng được tổng hợp bằng mã. Vì vậy mỗi tệp HTML chỉ khoảng 250 KB và chạy được khi không có mạng.

| Phần | Tệp trong `series/` |
|---|---|
| Lõi: khung hình, âm thanh, thời gian | `engine.js` |
| Ăn mừng, phản ứng, âm thanh và trang xem thử | `memes.js`, `meme-preview.html` |
| Luật chơi, địch, trùm | `game.js` |
| Bàn phím, cảm ứng, phát tiếng | `player.js` |
| Menu, thanh trạng thái, album | `interface.js` |
| Lời thoại và cốt truyện | `stories.js` (01–05), `finale.js` (06), `classic.js` (bản gốc) |
| Nhân vật và bot | `atlas.js`, `heroes.js`, `bots.js` |
| Cảnh vẽ, phố đêm, cảnh kiểu trailer | `art.js`, `city.js`, `cinema.js` |
| Xưởng poster | `poster.js` |
| Khung trang HTML | `shell.html` |

### Những điều dễ vấp

- **Số truyện trong mã khác số người chơi thấy.** Trong mã, 6 là bản gốc và 7 là Ngày Hết Pin, còn trên màn hình Ngày Hết Pin mang số 06. Đừng đổi số trong mã, vì kỷ lục của người chơi lưu theo số đó.
- **Nhạc màn đầu phải giữ nguyên từng mẫu.** `test-audio.cjs` so nhạc với bản cũ trong `legacy/`, nên đừng xoá thư mục này.
- **Thêm tệp mã mới** thì phải khai báo trong danh sách `scripts` của `build.cjs`.
- **`game.js` ở thư mục gốc** là mã cũ giữ làm tư liệu, không tham gia dựng game.

## Trailer

| Tệp | Nội dung |
|---|---|
| `hem7-trailer-dien-anh.mp4` | Bản chính, ngang 1920 × 1080, tiếng Anh, phụ đề Việt |
| `hem7-trailer-dien-anh-doc.mp4` | Bản dọc 1080 × 1920, tiếng Anh, phụ đề Việt |
| `hem7-trailer-dien-anh-tieng-viet.mp4`, `hem7-trailer-dien-anh-doc-tieng-viet.mp4` | Hai bản lồng tiếng Việt |
| `hem7-trailer-50s.mp4` | Trailer pixel 50 giây bản trước |

**Các video này không nằm trong git** vì quá nặng, hãy sao lưu riêng. Cách dựng lại nằm trong [trailer/README.md](trailer/README.md).

## Trước khi phát hành

- Chơi thử trên điện thoại thật. Các bài kiểm tra chỉ mô phỏng, chưa đo cảm giác chạm, tốc độ và âm thanh trên máy thật.
- Cân nhắc cái tên. "Avenjer" đọc gần tên thương hiệu của Marvel, có thể bị khiếu nại khi đăng hoặc bật kiếm tiền.
- Kiểm tra giấy phép từng giọng VieNeu trước khi dùng bản lồng tiếng Việt để quảng cáo.

## Tài liệu khác

- [HUONG-DAN-CHOI.md](HUONG-DAN-CHOI.md): hướng dẫn cho người chơi.
- [MO-TA-GAME.md](MO-TA-GAME.md): nhân vật và cốt truyện của bản gốc.
- [REVIEW-VA-5-KICH-BAN-HEM-7.md](REVIEW-VA-5-KICH-BAN-HEM-7.md): nhận xét bản gốc và kịch bản năm truyện đầu.
- [handoff.md](handoff.md): ghi chú kỹ thuật để người sau làm tiếp.
- [trailer/README.md](trailer/README.md): cách dựng trailer điện ảnh và các nguồn mở đã dùng.

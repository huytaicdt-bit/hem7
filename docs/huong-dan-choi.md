# Hẻm 7 Avenjer | Sáu câu chuyện và Ngày Mất Sóng

Mở `dist/index.html` bằng trình duyệt, chọn truyện rồi bấm **Chơi**. Nếu nhận tệp ZIP, hãy giải nén trước. Trình duyệt có thể chạy game ngoại tuyến. Mỗi truyện có bốn màn và cảnh sau phần kết. Trailer điện ảnh lồng tiếng Anh, phụ đề Việt, có bản ngang (`hem7-trailer-dien-anh.mp4`) và bản dọc (`hem7-trailer-dien-anh-doc.mp4`). Hai tệp này gửi riêng vì nặng, trong ZIP chỉ có trailer pixel 50 giây.

Từ màn chọn truyện đến lúc xem điểm, toàn bộ game dùng khung dọc 360 × 640 pixel với màu RGBA 32-bit, tỉ lệ 9:16. Trên máy tính, bạn dùng phím mũi tên hoặc phím số 1–7 để chọn, số 0 cho bản gốc, và nhấn Enter hoặc Space để chơi. Trên điện thoại, chạm tên truyện rồi chạm **Chơi truyện**. Dấu tích cạnh tên cho biết bạn đã hoàn thành truyện đó. Nút **Bản gốc** hoặc phím **7** mở Ngày Mất Sóng. Chọn **6 truyện** để quay lại danh sách.

## Ăn mừng và phản ứng

Hạ đủ 20 con bọ để xem Bà Tư nhảy Siu. Ở màn 2, thử chọn Cô Ba hoặc Chú Sáu trước khi trụ đổ để xem màn tung xôi hoặc bốc đầu xe. Sau đoạn cuối danh đề, cả hẻm cùng nâng chiếc dép vàng.

Trong cảnh ăn mừng, bấm **S** hoặc chạm **Lưu ảnh** để giữ lại khoảnh khắc. Bấm **F**, **Space** hoặc chạm **Bỏ qua** để đi tiếp. Khi phản ứng hiện ở góc trong trận, bạn vẫn kéo ngang và đổi người như thường.

Mở trang xem thử 20 meme (`dist/xem-meme.html`) để chọn từng cảnh, kéo thanh thời gian và bật tiếng. Trang này không ghi điểm hay thay đổi tiến độ chơi.

## Chọn truyện

| Truyện | Thêm vào sau link game | Manh mối đầu tiên |
|---|---|---|
| 01 · Ông Chín, hết ca rồi! | `?truyen=1` | Ai bấm Chơi lại lần thứ 99? |
| 02 · Hẻm 7 đụng Hẻm 7 | `?truyen=2` | Cả hai chiếc dép đều là dép trái. |
| 03 · Còn một người đang xem | `?truyen=3` | Người xem tăng vọt sau một cú đập dép. |
| 04 · Ai hốt ba trăm ngàn? | `?truyen=4` | Nhìn kỹ hạt mưa trong camera. |
| 05 · Nhà mình hồi đó | `?truyen=5` | Căn nhà đã dỡ mười năm vẫn phát Wi-Fi. Có hai kết thúc. |
| 06 · Ngày Hết Pin | `?truyen=6` | Cả hẻm còn đúng 1% pin. Ai đang giữ ổ cắm? |
| 07 · Nếu bà cầm búa **(mới)** | `?truyen=7` | Trùm đỡ búa bằng hai ngón tay. Vậy hắn sợ gì? |
| Bản gốc · Ngày Mất Sóng | `?truyen=goc` | Ai đã tắt Wi-Fi của Bà Tư? |

Game nằm gọn trong một tệp `index.html`. Muốn gửi thẳng một truyện cho bạn bè, thêm phần trong bảng vào sau link, ví dụ `index.html?truyen=3`. Người nhận vẫn chuyển qua các truyện khác được.

## Điều khiển

| Thao tác | Máy tính | Điện thoại dọc |
|---|---|---|
| Di chuyển | ← → hoặc A, D | Kéo ngang nửa dưới |
| Đổi người | Space hoặc Enter để đổi lần lượt, phím 1–4 để chọn nhanh | Chạm nửa trên hoặc chạm tên nhân vật đã mở ở đáy màn |
| Đọc tiếp | Space hoặc Enter | Chạm màn hình |
| Bỏ qua cả cảnh | F | Nút **Bỏ qua** |
| Dừng và chọn truyện khác | Esc hoặc P | Hai vạch ở góc trên phải |
| Bật, tắt âm thanh | M | Hình loa |
| Phóng to toàn màn hình | Z | Nút bốn góc cạnh hình loa, hoặc trong bảng tạm dừng |
| Lưu ảnh khi chơi hoặc xem cảnh đặc biệt | S | Biểu tượng máy ảnh trên cùng hoặc **Lưu ảnh** |
| Mở album của truyện đã thắng | G ở màn chọn truyện | **Xem lại ảnh** |
| Mở xưởng poster | O ở màn chọn truyện | Nút **Poster** |

Nút phóng to chỉ hiện khi trình duyệt cho phép. Trên iPhone, mở game bằng Safari rồi chọn **Chia sẻ → Thêm vào MH chính** và mở game từ biểu tượng Bà Tư. Thoát toàn màn hình giữa trận thì game tự tạm dừng.

Khi tạm dừng hoặc xem kết quả, dùng phím lên, xuống rồi Enter để chọn, hoặc chạm thẳng vào nút trên màn hình.

## Cứ kéo ngang, cả hẻm lo phần đánh

| Nhân vật | Vũ khí | Câu cửa miệng |
|---|---|---|
| 1 · Bà Tư | Dép tự tìm bọ gần nhất phía trước rồi bay về | “Mất sóng chứ dép vẫn có GPS!” |
| 2 · Cô Ba | Ba viên xôi làm chậm cả cụm bọ | “Không mua xôi cũng dính!” |
| 3 · Chú Sáu | Còi đôi bắn nhanh thành hai luồng | “Huỷ cuốc hả? Chú tới rồi!” |
| 4 · Ông Chín | Còi tạo sóng chắn rộng, xoá đạn trên đường đi | “Tuýt! Đạn cũng phải dừng!” |

Ba con bọ lọt xuống đường làm mất một vạch Wi-Fi. Khi còn một vạch trong trận, vòng sáng quanh nhân vật báo cả hẻm sẽ đỡ giúp một lần. Lúc thanh **Hợp lực** đầy, bốn người từ khu phố đảo ngược sẽ cùng tung đòn. Bạn an toàn trong lúc đó. Ở màn hứng đồ, chỉ cần kéo đến gần vật phẩm để hút về. Nếu thua, bấm **Thử lại màn** để giữ điểm từ đầu màn đó. Về chọn truyện hoặc tải lại trang sẽ bắt đầu lượt mới.

Ở màn Đổi ca, chờ chữ **ĐỔI CA** hiện rồi mới bấm. Lần đầu không giới hạn thời gian. Hai lượt sau có 3,75 giây mỗi lượt. Lá chắn không áp dụng cho nhịp sét bị lỡ. Trong **Nhà mình hồi đó**, đi sang trái hoặc phải và giữ vị trí một giây để chọn. Sau kết đầu tiên ở bếp xưa, bạn có thể chọn lại ngay tại ngưỡng cửa.

Kỷ lục và dấu hoàn thành được lưu trong trình duyệt nếu trình duyệt cho phép lưu dữ liệu cục bộ.

## Gặp con nào, đánh kiểu đó

| Bot | Cách nhận ra | Cách trị |
|---|---|---|
| Bọ hút sóng | Bay lượn theo đàn ba con | Bắn thoải mái, đừng để lọt |
| Bot khiên | Ôm tấm khiên gạch, đi chậm | Bắn bể khiên trước. Còi Ông Chín bắt hạ khiên ngay |
| Drone 999 | Lơ lửng trên cao, bắn chậm | Né từng viên. Để lâu nó tự bay đi, không tính lọt |
| Trâu ngốn data | Đứng cào đất, hiện dấu **!** và vạch đỏ | Hạ trước khi nó lao, hoặc né khỏi vạch đỏ |

Trong **Ngày Hết Pin**, đèn đường sẽ tắt từng đợt ở màn 1. Bà Tư có vầng sáng riêng, còn mắt bọ vẫn đỏ trong bóng tối. Ở màn 3, trùm càng yếu thì hàng xóm vô đội càng đông. Đủ **9/9** mới tung được chiêu chung. Màn cuối hứng cục pin cho đủ 100% và né mộc **RÚT**.

## Xưởng poster

Bấm **Poster** ở màn chọn truyện hoặc **Làm poster khoe** sau khi thắng. Có 9 nhân vật, 6 nền, 24 danh hiệu và 14 câu nói. Chạm vùng nào trên poster thì đổi vùng đó. **Tự viết** để ghi câu của bạn (tối đa 60 chữ), **Ký tên** để thành thành viên thứ 10 (tối đa 14 chữ), **Trộn** để bốc ngẫu nhiên. **Lưu ảnh** tạo PNG 1080 × 1920 không dính nút bấm.

Trên máy tính: trái, phải đổi người; lên, xuống đổi nền; D đổi danh hiệu; C đổi câu; V tự viết; T ký tên; R trộn; S lưu; Esc đóng.

## Lưu khoảnh khắc

Game tự giữ lại khung hình lúc cả hẻm tung chiêu chung. Thắng xong, chọn **Khoảnh khắc của bạn** để xem và lưu, có sẵn tên đã ký trên poster và điểm của bạn.

Mỗi truyện có ba cảnh chụp riêng, Ngày Hết Pin có bốn. Khi thấy nút **Lưu ảnh**, bạn có thể dừng đọc bao lâu tuỳ thích. Lưu xong, chạm **Tiếp** để trở lại câu chuyện. Trong trận, chạm biểu tượng máy ảnh để lấy đúng khung hình đang chơi. Ảnh PNG dọc 1080 × 1920 được tạo ngay trên máy, bỏ các nút điều khiển và giữ nguyên nét pixel. Trên iPhone, chọn **Lưu hình ảnh** trong bảng chia sẻ. Khi mở game ngay trong Zalo hoặc Facebook, ảnh hiện ra để bạn nhấn giữ và lưu.

Sau khi thắng, album mở cả những cảnh đã bỏ qua. Chạm hai bên hoặc dùng phím trái, phải để chuyển ảnh. Dùng **X** hoặc Esc để đóng. Không có thao tác tự đăng ảnh lên mạng.

## Nhạc nền

Màn đầu giữ nguyên bản nhạc của Ngày Mất Sóng. Màn 2 thay nhịp bass và bè rải. Màn 3 thêm trống khi đánh trùm. Năm truyện đầu có năm phần đệm riêng ở màn 4. Ngày Mất Sóng dùng chung phần đệm với Hẻm 7 đụng Hẻm 7. Các truyện này giữ cùng giai điệu và nhịp 150 BPM. Ngày Hết Pin có bản phối riêng 125 BPM, nặng tiếng trống và âm trầm; tới màn sạc pin thì chuyển sang giọng trưởng. Nhạc chạy từ màn chờ, hạ nhỏ lúc đọc thoại, tạm dừng, chọn kết hoặc xem điểm. Nếu trình duyệt chặn tự phát, chạm vào game hoặc nhấn phím để bật nhạc. Khi chuyển sang thẻ khác, âm thanh sẽ tạm ngưng.

## Bản gốc và mã nguồn

Bản 32-bit dùng mã trong `src/`. Tệp `src/art/atlas.js` và `src/art/heroes.js` chứa nhân vật, `src/art/bots.js` chứa bot và trùm, `src/art/city.js` vẽ phố đêm, `src/stories/classic.js` giữ 42 câu thoại gốc (chỉ chỉnh vài chữ cho đúng giọng miền Nam). Bản 16-bit dùng để đối chiếu âm thanh nằm trong `tests/fixtures/ban-goc.html`. Từ thư mục dự án, dùng Node.js để dựng lại game và chạy kiểm tra.

```powershell
npm run build
npm test
node trailer/pixel.cjs đường-dẫn-ffmpeg
```

`npm test` dựng lại game rồi chạy song song mọi bài kiểm tra, xong trong khoảng hai phút. `trailer/pixel.cjs` dựng lại trailer pixel 50 giây và cần có ffmpeg. Cách dựng trailer điện ảnh nằm trong [trailer/README.md](../trailer/README.md).

Các bài kiểm tra chạy logic trò chơi, vẽ khung hình trong bộ nhớ và mô phỏng sự kiện điều khiển. Chúng chưa đo trải nghiệm cảm ứng, hiệu năng và âm thanh trên điện thoại thật.

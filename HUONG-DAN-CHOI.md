# Hẻm 7 Avenjer | Năm câu chuyện và Ngày Mất Sóng

Mở [index.html](index.html) bằng trình duyệt, chọn truyện rồi bấm **Chơi**. Nếu nhận tệp ZIP, hãy giải nén trước. Trình duyệt có thể chạy game ngoại tuyến. Mỗi truyện có bốn màn và cảnh sau danh đề.

Từ màn chọn truyện đến lúc xem điểm, toàn bộ game dùng khung dọc 360 × 640 pixel với màu RGBA 32-bit, tỉ lệ 9:16. Trên máy tính, bạn dùng phím mũi tên hoặc phím số 1–5 để chọn và nhấn Enter hoặc Space để chơi. Trên điện thoại, chạm tên truyện rồi chạm **Chơi truyện**. Dấu tích cạnh tên cho biết bạn đã hoàn thành truyện đó. Nút **Bản gốc** hoặc phím **6** mở Ngày Mất Sóng. Chọn **5 truyện** để quay lại danh sách.

## Chọn truyện

| Mở trực tiếp | Manh mối đầu tiên |
|---|---|
| [01 · Ông Chín, hết ca rồi!](phien-ban/01-doi-ca.html) | Ai bấm Chơi lại lần thứ 99? |
| [02 · Hẻm 7 đụng Hẻm 7](phien-ban/02-hai-hem.html) | Cả hai chiếc dép đều là dép trái. |
| [03 · Còn một người đang xem](phien-ban/03-mot-nguoi-xem.html) | Người xem tăng vọt sau một cú đập dép. |
| [04 · Ai hốt ba trăm ngàn?](phien-ban/04-ba-tram-ngan.html) | Nhìn kỹ hạt mưa trong camera. |
| [05 · Nhà mình hồi đó](phien-ban/05-nha-minh.html) | Căn nhà đã dỡ mười năm vẫn phát Wi-Fi. Có hai kết thúc. |
| [Bản gốc · Ngày Mất Sóng](hem7avenfer.html) | Ai đã tắt Wi-Fi của Bà Tư? |

Các tệp trong thư mục `phien-ban` đều tự chạy. Mỗi tệp mở sẵn một truyện và có thể chuyển qua bốn truyện khác. Nếu muốn giữ duy nhất một tệp, chỉ cần `index.html`.

## Điều khiển

| Thao tác | Máy tính | Điện thoại dọc |
|---|---|---|
| Di chuyển | ← → hoặc A, D | Kéo ngang nửa dưới |
| Đổi người | Space hoặc Enter | Chạm nửa trên |
| Đọc tiếp | Space hoặc Enter | Chạm màn hình |
| Bỏ qua cả cảnh | F | Nút Bỏ cảnh |
| Dừng và chọn truyện khác | Esc hoặc P | Hai vạch ở góc trên phải |
| Bật, tắt âm thanh | M | Hình loa |

Khi tạm dừng hoặc xem kết quả, dùng phím lên, xuống rồi Enter để chọn, hoặc chạm thẳng vào nút trên màn hình.

Nhân vật tự tấn công. Bà Tư đánh mạnh, Cô Ba làm chậm bọ, Chú Sáu chạy nhanh, Ông Chín thổi còi chặn đạn. Ba con bọ lọt xuống đường làm mất một vạch Wi-Fi. Khi thua, bấm **Thử lại màn** để giữ điểm từ đầu màn đó. Về chọn truyện hoặc tải lại trang sẽ bắt đầu lượt mới.

Ở màn Đổi ca, chờ chữ **ĐỔI CA** hiện rồi mới bấm. Trong **Nhà mình hồi đó**, đi sang trái hoặc phải và giữ vị trí một giây để chọn. Sau kết đầu tiên ở bếp xưa, bạn có thể chọn lại ngay tại ngưỡng cửa.

Kỷ lục và dấu hoàn thành được lưu trong trình duyệt nếu trình duyệt cho phép lưu dữ liệu cục bộ. Các tệp HTML mở riêng có thể có kỷ lục riêng.

## Nhạc nền

Màn đầu giữ nguyên bản nhạc của Ngày Mất Sóng. Màn 2 thay nhịp bass và bè rải. Màn 3 thêm trống khi đánh trùm. Năm truyện mới có năm phần đệm riêng ở màn 4. Ngày Mất Sóng dùng chung phần đệm với Hẻm 7 đụng Hẻm 7. Cả bốn màn giữ cùng giai điệu và nhịp 150 BPM. Một vài cảnh chủ ý ngắt nhạc để nghe rõ tiếng còi, tiếng ngáy hay tiếng muỗng rơi.

## Bản gốc và mã nguồn

Bản 32-bit dùng mã trong `series/`. Tệp `series/atlas.js` chứa các nhân vật và vật phẩm, `series/city.js` vẽ phố đêm, `series/classic.js` giữ 42 câu thoại gốc. Bản 16-bit dùng để đối chiếu âm thanh nằm trong `legacy/hem7avenfer.html`. Từ thư mục dự án, dùng Node.js để dựng lại bảy tệp HTML và chạy kiểm tra.

```powershell
node series/build.cjs
node series/test.cjs --full
node series/test-player.cjs
node series/test-audio.cjs
```

Các bài kiểm tra chạy logic trò chơi, vẽ khung hình trong bộ nhớ và mô phỏng sự kiện điều khiển. Chúng chưa đo trải nghiệm cảm ứng, hiệu năng và âm thanh trên điện thoại thật.

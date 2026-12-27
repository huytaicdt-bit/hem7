# Hẻm 7 Avenjer: Ngày Mất Sóng

> Mở `dist/index.html?truyen=goc` để chơi Ngày Mất Sóng, hoặc đọc [hướng dẫn chơi](huong-dan-choi.md). Bản 16-bit lưu tại [tests/fixtures/ban-goc.html](../tests/fixtures/ban-goc.html).

Game hành động pixel art 32-bit chạy trên trình duyệt, chơi được cả trên máy tính và điện thoại. Một biệt đội hàng xóm đời thường của Hẻm 7 đứng lên cứu con hẻm (và "cả thế giới") khỏi thảm hoạ mất wifi. Đây là trò nhại các khuôn mẫu chung của phim biệt đội siêu anh hùng; mọi nhân vật, cốt truyện, hình ảnh và âm thanh đều tự làm.

- **Thể loại:** hành động bắn tự động, có cốt truyện, 4 màn
- **Thời lượng:** khoảng 2 phút 20 giây khi máy tự chơi, thay đổi theo tốc độ đọc thoại
- **Tông màu:** xanh lá tối, u ám
- **Đồ họa** dùng khung dọc 360 × 640. Bản 32-bit nằm trong `src/`. Mã cũ `game.js` nằm trong `archive/` trên máy và trong lịch sử git.

## Nhân vật

### Biệt đội Hẻm 7

| Anh hùng | Biệt danh | Đòn đánh | Câu cửa miệng |
|---|---|---|---|
| Bà Tư | Dép lào hạng nặng | Ném dép bay thẳng vào địch | "Ai tắt wifi của bà?" |
| Cô Ba | Xôi gấc dính chặt | Ném xôi, địch dính xôi thì chậm lại | "Ăn xôi không con?" |
| Chú Sáu | Xe ôm tốc biến | Chạy nhanh nhất, bắn chữ "BÍP" liên tục | "Đi đâu? Hai chục!" |
| Ông Chín | Bảo vệ không bao giờ ngủ | Thổi còi chặn đạn | "Gửi xe chưa?" |

### Phản diện

- **Vua Mất Sóng:** cục phát wifi bọc vỏ sắt, hút sạch wifi và bắn đạn "404". Câu tuyên bố: "Từ nay cả thế giới chỉ còn một vạch!"
- **Cục Phát Cũ:** bộ mặt thật của Vua Mất Sóng (xem phần cú lật).
- **Hoá Đơn:** thủ phạm thật, trùm của màn cuối.
- **Lính:** bọ hút sóng, bot khiên, drone 999, trâu ngốn data.

## Cốt truyện

1. **Mở đầu:** 9 giờ tối, cả Hẻm 7 đang lướt mạng thì mất sóng. Vua Mất Sóng hiện lên đòi xoá sổ wifi của thế giới.
2. **Màn 1 — Đêm mất sóng:** chỉ có Bà Tư, cần hạ 20 con bọ hút sóng.
3. **Tập hợp:** Cô Ba và Chú Sáu vào đội, từ đây người chơi đổi được nhân vật.
4. **Màn 2 — Cột ăng-ten đen:** phá cột phát sóng của địch.
5. **Ông Chín ra mặt:** "Tuýt! Cái đĩa bay kia! Đậu sai chỗ rồi!"
6. **Màn 3 — Vua Mất Sóng:** trận đánh trùm, có chiêu cả đội cùng ra đòn.
7. **Hy sinh giả:** Ông Chín lao ra đỡ chiêu cuối rồi ngã xuống, cả hẻm im lặng… hoá ra ông chỉ ngủ gục lần đầu sau 30 năm canh hẻm.
8. **Cú lật thứ nhất:** dép Bà Tư làm vỡ vỏ sắt của trùm. Bên trong là cục phát wifi cũ dán nhãn "Nhà Bà Tư", bị vứt ra bãi rác khi bà đổi mạng mới, nên giận mà hút wifi.
9. **Cú lật thứ hai:** cục phát cũ chỉ hút được wifi một con hẻm. Bà Tư: "Thì Hẻm 7 là cả thế giới của bà chứ gì." Rồi Ông Chín tỉnh dậy nhớ ra cả hẻm chưa đóng tiền mạng tháng này. Thủ phạm thật là Hoá Đơn Tiền Mạng.
10. **Màn 4 — Hoá đơn tử thần:** cả đội góp đủ 300 ngàn bằng cách hứng tiền rơi và né mộc "PHẠT". Cục Phát Cũ quay sang giúp đội.
11. **Kết:** có wifi lại. Cục Phát Cũ được ở chòi bảo vệ, phát wifi cho khách gửi xe, mật khẩu "hem7xinchao".
12. **Cảnh sau phần kết:** điện thoại Chú Sáu còn 1% pin, rồi có tiếng cười: "Ta là… Vua Hết Pin!" (phần sau chính là truyện 06, Ngày Hết Pin).

## Cách chơi

| Thao tác | Máy tính | Điện thoại |
|---|---|---|
| Di chuyển | Phím mũi tên | Kéo nửa dưới màn hình |
| Đánh | Tự động | Tự động |
| Đổi anh hùng, qua lời thoại | Phím Space | Chạm nửa trên màn hình |

- **Mạng sống:** số vạch wifi. Để 3 con bọ lọt xuống đường là mất một vạch; mất hết vạch là thua.
- **Chiêu chung:** đánh đủ lâu thì cả đội cùng tung một chiêu.
- **Chơi lại:** game bắt đầu lại từ màn đang dở.

## Kiểm thử

- Bản Ngày Mất Sóng 32-bit thắng cả 4 lượt tự chơi, mất khoảng 135–139 giây mỗi lượt.
- Kiểm tra bằng `npm test`.

## Lưu ý khi đăng

- Tên truyện được cấu hình trong `src/stories/classic.js` và `src/stories/stories.js`.
- Tên "Avenjer" đọc gần tên thương hiệu phim; có thể bị khiếu nại khi đăng game hoặc bật kiếm tiền. Không dùng tên, logo, kiểu chữ, nhạc, câu thoại hay nhân vật của phim gốc trong game, ảnh bìa và mô tả.
- Trailer chính của Ngày Hết Pin là `hem7-trailer-dien-anh.mp4` (ngang) và `hem7-trailer-dien-anh-doc.mp4` (dọc). Bản pixel 50 giây trước đó là `hem7-trailer-50s.mp4`. Video trailer cũ (`videos_v8/11-biet-doi-hem-7-trailer-vi-khong-loi.mp4`) vẫn ghi tên cũ "Biệt Đội Hẻm 7: Ngày Mất Sóng" và tông màu cũ.

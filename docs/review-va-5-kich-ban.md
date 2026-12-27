# Hẻm 7 Avenjer | Review game và 5 kịch bản

**Mình chọn “Ông Chín, hết ca rồi!” để làm trước.** Sau ba màn quen tay bấm đổi người, tới lúc Ông Chín sắp ngã, người chơi thấy đúng nút ấy mang dòng chữ **ĐỔI CA**. Cả câu chuyện nằm trong một cú bấm.

| Kịch bản độc lập | Cảnh đáng đưa lên trailer | Công làm thêm dự kiến |
|---|---|---|
| 1. Ông Chín, hết ca rồi! | Cục Phát Cũ đã bấm “Chơi lại” 99 lần để cứu một người | Vừa. Thay luật màn 4 |
| 2. Hẻm 7 đụng Hẻm 7 | Hai chiếc dép trái, hai Bà Tư, một địa chỉ | Khá nhiều. Thêm hẻm lộn ngược và đội thứ hai |
| 3. Còn một người đang xem | Cả hẻm phải tìm ra ai còn xem livestream của trùm | Vừa. Thêm bộ đếm người xem và đổi vật phẩm |
| 4. Ai hốt ba trăm ngàn? | Camera bắt được Chú Sáu lấy tiền ngay lúc chú đang xem camera | Ít nhất. Giữ cả bốn mục tiêu và vật phẩm hiện có |
| 5. Nhà mình hồi đó | Mạng Wi-Fi của căn nhà đã bị dỡ bỗng hiện đủ bốn vạch | Vừa. Thêm cảnh xưa, âm thanh và hai kết |

## Bản hiện tại chơi ra sao?

Mình đọc [MO-TA-GAME.md](MO-TA-GAME.md), đối chiếu với [game.js](game.js) và chạy trực tiếp hai đoạn mã nhúng trong [index.html](index.html) bằng Node.js. Phần game trong HTML khớp với game.js. Cả tám lượt tự chơi với hạt giống ngẫu nhiên từ 1 đến 8 đều thắng, dài 135,7–140,8 giây ở tốc độ 60 khung hình/giây. Số đo gồm thẻ tên màn và thời gian chuyển cảnh. Người chơi tự bấm qua thoại nên thời lượng thực tế sẽ khác.

**Cái đáng giữ nhất là chất hài của từng nghề.** Ông bảo vệ nhìn thấy đĩa bay liền bắt lỗi đỗ xe. Cô bán xôi có thể dính cả bầy bọ. Bà Tư nói “Hẻm 7 là cả thế giới của bà” nghe rất thật vì mình vừa chạy qua chạy lại dưới đúng mấy mái nhà ấy. Hãy cho người chơi thấy một người trong từng căn nhà cần được cứu.

| Chỗ bị hụt | Sửa ngay trong lúc chơi |
|---|---|
| [Sau trùm có 18 trong tổng số 42 hộp thoại](game.js#L161-L179). Chế độ tự chơi mất 24 giây ở đó, dài hơn cả màn 4 chỉ mất 12,5–17,7 giây. | Đưa manh mối đầu tiên vào màn 1, cho người chơi kiểm chứng ở màn 2. Sau trận trùm chỉ giữ 3–4 câu dẫn thẳng vào hành động cuối. |
| [Trùm đã hết máu](game.js#L318-L321), rồi cảnh chuyện cho Bà Tư đánh vỡ vỏ bất kể người chơi vừa dùng ai. | Để chính phát đánh cuối hoặc chiêu Hợp lực làm vỡ giáp. Qua khe vỡ, người chơi thấy ngay thứ mình vừa đánh. |
| [Hợp lực tự nổ khi đủ điểm](game.js#L354-L356). Cả đội có thể xuất hiện dù người chơi chẳng đổi ai. | Giữ chiêu tự động cho dễ chơi. Dùng một lần đổi người có chủ đích ở đoạn quyết định để người chơi thật sự cứu đồng đội. |
| [Cục Phát Cũ hứa giúp](game.js#L179) rồi biến khỏi [phần chơi góp tiền](game.js#L357-L365). Hoá Đơn xuất hiện quá muộn để người chơi kịp nghi ngờ. | Nếu giữ tuyến tiền mạng, đưa biên lai vào cảnh mở. Cho Cục Phát Cũ hút tờ 50K về phía người chơi hoặc chặn một con dấu PHẠT ngay trước mắt họ. |

**Một chi tiết cần tính khi dựng.** [Màn hình tiêu đề](index.html#L341-L363) cho máy tự chơi ở phía sau. Nếu để lâu, tình tiết quan trọng có thể hiện sau bảng “Chơi”. Nên giới hạn phần trình diễn ở màn 1. Vì người chơi thua được chơi lại ngay đầu màn, mỗi thẻ nhiệm vụ phải nói rõ cần làm gì kể cả khi chưa đọc lại lời thoại.

Các phần dưới là năm phương án riêng cho game dọc 180 × 320. Mỗi phương án giữ di chuyển ngang, tự đánh, Space hoặc chạm phía trên để đổi nhân vật. Chữ in đậm ở bốn màn là mục tiêu có thể đưa lên màn hình. Những luật mới đều là đề xuất. Các liên kết cộng đồng dẫn đến giả thuyết hoặc bình luận của fan về *Avengers: Doomsday* và có thể chứa tiết lộ phim.

Khi đưa vào game, chỉ cần chuyển những câu có tên người nói thành hộp thoại. Phần mô tả dành cho người dựng cảnh. [Bộ chữ pixel](index.html#L130-L175) thiếu vài dấu câu. Các câu thoại tách riêng bên dưới dùng ba dấu chấm thường để game hiển thị đúng. Ở các bảng thông báo, dùng gạch ngang thay cho dấu chấm giữa.

---

## 1. Ông Chín, hết ca rồi!

*Bí ẩn vòng lặp, tình hàng xóm. Nhân vật chính là Ông Chín và cái máy ở chung chòi với ông.*

### Mở màn

Đêm cuối trước khi nghỉ hưu, Ông Chín lấy miếng băng keo dán lại cái ăng-ten gãy cho Cục Phát Cũ. Hai cái ly trà để cạnh nhau. Một ly kê dưới chân máy cho khỏi cập kênh.

> **Ông Chín** — Mai tui nghỉ rồi. Mày ở đây ngoan nghen.

Chớp trắng. Tiếng còi gãy ngang. Ông Chín nằm giữa đường. Một con trỏ run run bấm **CHƠI LẠI**. Đồng hồ quay ngược về 21 giờ. Góc màn hình hiện **LẦN 100**.

> **Bà Tư** — Ai tắt Wi-Fi của...
>
> **Giọng trong chòi** — ...bà. Biết rồi. Bà vô nhà giùm con!

### Bốn màn

1. **Dẹp 20 con bọ.** Bọ kéo thành hàng chắn đường vào chòi. Mỗi khi Bà Tư áp sát, loa báo trước chỗ chúng sắp rơi. Lần thứ ba, bà đứng đợi sẵn, dép giơ ngang đầu. “Ê. Sao mày rành đường dép của bà vậy?”
2. **Phá cột phát lại.** Cô Ba lấy xôi bịt loa. Vẫn nghe tiếng Ông Chín nói “Để tôi đỡ!” từ trong cột. Chú Sáu chạy tới đâu, hình bóng ông ngã xuống hiện ở đó. Cột vỡ, lộ 99 đoạn ghi hình cùng kết thúc lúc 21 giờ 01. Đoạn nào ông cũng đứng một mình dưới đường dây sắp trúng sét.
3. **Phá giáp Vua Mất Sóng.** Ông Chín vào đội. Khi người chơi đổi sang ông, hai viên đạn 404 đang nhắm thẳng vào ông bỗng rẽ sang hai bên. Khi nửa giáp rơi xuống, lộ miếng băng keo ông vừa dán. Hợp lực làm bung vỏ máy. Bên trong chỉ có Cục Phát Cũ và một nút CHƠI LẠI mòn vẹt. Đồng hồ nhảy sang 21 giờ 00 phút 56 giây.

> **Cục Phát Cũ** — Con cắt mạng, đuổi hết người ta về. Sao lần nào ông cũng ra?
>
> **Ông Chín** — Ngoài này còn mày mà.

Sét chạy dọc dây điện về phía chòi. Ông Chín bước lên đúng vị trí trong cả 99 đoạn phim.

> **Ông Chín** — Để... tôi...
>
> **Bà Tư** — Hết ca rồi, ông Chín!

4. **Đổi ca, đỡ 4 nhịp sét.** Còi của ông đỡ nhịp đầu rồi nứt. Trò chơi chậm lại, ô chân dung Bà Tư sáng lên. Hiện **SPACE / CHẠM ĐỂ ĐỔI CA**. Mỗi lần bấm, người tiếp theo vào đỡ một nhịp. Dép cao su hất tia thứ hai lên mái, xôi ghim dây đứt vào cột, Chú Sáu kéo đầu dây cuối ra khỏi chòi. Bốn ô nhân vật lần lượt sáng thành bốn vạch Wi-Fi.

### Kết

Ông Chín vẫn ngã. Con trỏ bò tới nút **CHƠI LẠI**. Giữ im một nhịp.

**Khò…**

Đồng hồ chuyển sang **21 giờ 02**. Lần đầu tiên trong cả trò chơi, trời hết xanh lét. Cục Phát Cũ xoá nút Chơi lại trên màn hình của nó.

> **Cục Phát Cũ** — Bà Tư ơi, giờ này ngày nào ổng cũng ngáy hả bà?
>
> **Bà Tư** — Bà cũng mới được nghe lần đầu.

**Sau danh đề.** Sáng hôm sau, trước chòi có bảng phân công viết tay. “Thứ Hai Bà Tư. Thứ Ba Cô Ba. Thứ Tư Chú Sáu.” Bên dưới, ai đó dán thêm một mảnh giấy. “Ca đêm để con.” Một bóng đèn xanh chớp chớp.

**Để chơi mượt.** Đồng hồ chạy theo diễn biến, tránh phạt người đọc chậm. Lần đổi đầu chờ người chơi bấm. Hai lần sau có dấu chớp báo trước. Lỡ nhịp thì mất một vạch và đánh lại nhịp đó. Nếu thua, chơi lại ngay từ lúc còi nứt. Nút Chơi lại thật của game vẫn hoạt động.

**Gợi hứng.** [Một giả thuyết về vòng lặp trên r/MCUTheories](https://www.reddit.com/r/MCUTheories/comments/1yq9bw0/doomsday_and_the_recontextualization_of_loki/) đặt câu hỏi điều gì có thể làm một chuỗi thất bại lặp đi lặp lại đổi hướng. Ở Hẻm 7, cái máy đã thử thay mọi thứ trừ người đứng gác.

---

## 2. Hẻm 7 đụng Hẻm 7

*Hài hành động đa vũ trụ. Đây là phương án có hình ảnh mở màn mạnh nhất.*

### Mở màn

Bà Tư quăng dép lên trời. **BỐP!** Một chiếc dép khác bay xuống đập trúng nó. Cả hai cùng là dép trái, cùng khâu quai bằng chỉ đỏ.

Khung hình kéo rộng. Một Hẻm 7 thứ hai treo ngược trên đầu hẻm mình. Trên hai sợi dây phơi sắp chạm nhau có hai cái quần đùi y hệt.

> **Bà Tư trên trời** — Dẹp cái mái tôn qua coi! Đụng bàn thờ nhà tui bây giờ!
>
> **Tổng Đài 404** — Trùng địa chỉ. Xin chọn một hẻm để xoá.

### Bốn màn

1. **Giữ bảng tên hẻm.** Bà Tư hạ 20 bọ đang gặm số 7. Cứ năm con rơi, hai mái nhà lại nhích gần nhau. Phía trên, một bà khác cũng đang cứu bảng tên của mình.
2. **Hạ cột kéo hai hẻm.** Tổng Đài chỉ vào một cột đen. Mỗi phát trúng cột, một cửa sổ bên kia tắt đèn. Cô Ba bắt gặp một đứa nhỏ áp tờ giấy lên cửa kính. Chữ lộn ngược. Cô xoay điện thoại. “CÔ ƠI, NHÀ CON.” Cột vỡ, cả hẻm trên trời rơi xuống. Hai Cô Ba cùng quăng xôi níu hai mái tôn dính vào nhau.
3. **Đánh Tổng Đài 404.** Nó đã dụ cả hai bên phá chân chống của nhau để khỏi phải xử lý địa chỉ trùng. Ông Chín thổi còi. Cả hai hẻm đứng khựng. Ông chỉ lên cái loa đang ra lệnh. Hai đội bắn vào giữa. Đúng lúc Hợp lực, tám người cùng xuất hiện. Hai chiếc dép đầu phim kẹp bẹp cái loa.

> **Tổng Đài** — Một địa chỉ... chỉ được một nhà...
>
> **Chú Sáu** — Ai nói? Tui mới giao tô bún số 7 xẹt 12 xẹt 3 xẹt 6 đó!
>
> **Bà Tư** — Vậy kiếm cho bà cái xẹt!

4. **Ghép bảng HẺM 7/1.** Hứng ba mảnh bảng rơi từ xác Tổng Đài gồm **7**, **/** và **1**. Né dấu XOÁ. Mảnh còn thiếu rơi lại cho tới khi bắt được. Mỗi mảnh vừa khớp, một dãy cửa sổ phía trên sáng lại. Khi bảng mới được gắn, hai hẻm tách ra, nối với nhau bằng một cái cầu thang chung.

### Kết

Hai Bà Tư ngồi ở hai đầu cầu thang, mỗi người xỏ một đôi dép đủ cặp. Đứa nhỏ lật tờ giấy. Mặt sau ghi “CÔ ĂN XÔI HÔNG?”

**Sau danh đề.** Chú Sáu nhận cuốc xe đầu tiên qua Hẻm 7/1. Khoảng cách 2 mét. Chú bấm “Đã tới”.

> **Chú Sáu** — Anh đứng dưới nhà em rồi nè.
>
> **Khách** — Em cũng đang đứng dưới nhà anh mà!

**Để chơi mượt.** Chỉ vẽ phần mái, dây phơi và bóng người lộn ngược phía trên. Đội bên kia tự phối hợp theo người chơi, đạn của họ không gây sát thương cho mình. Lúc cột vỡ, hai Cô Ba cứu hẻm ngay để người chơi hiểu vì sao hành động tiếp theo là đổi mục tiêu.

**Gợi hứng.** [Tranh luận về hai thế giới cùng muốn sống trên r/MCUTheories](https://www.reddit.com/r/MCUTheories/comments/1unl3qh/) gợi ra thế khó của hai đội đều có lý do để chiến đấu. Cách giải đến từ kinh nghiệm tìm nhà trong hẻm của một chú xe ôm.

---

## 3. Còn một người đang xem

*Hài châm biếm. Cô Ba bán được mẻ xôi lớn nhất đời nhờ một con trùm rất sợ mất khán giả.*

### Mở màn

Trên điện thoại Cô Ba hiện **ĐANG LIVE · 1 NGƯỜI XEM**.

> **Cô Ba** — Má coi giùm con, tiếng có bị rè hông?
>
> **Bà Tư** — Tao đứng kế bên mày mà.

Một con bọ đáp lên nồi xôi. Bà Tư đập dép. **1 → 48 người xem.** Một bình luận chạy qua. “BÀ ƠI LÀM LẠI ĐI.” Từ trong camera, một bàn tay thả thêm bọ xuống.

### Bốn màn

1. **Đập 20 con bọ.** Bọ nổ thành tim hồng. Đủ 300 người xem, Wi-Fi cả hẻm bị hút vào một buổi phát duy nhất mang tên “BÀ NGOẠI ĐẠI CHIẾN QUÁI VẬT”. Góc màn hình của Cô Ba vẫn hiện **ĐÃ BÁN 0**.
2. **Hạ cột quay lén.** Chú Sáu chạy qua trái, ống kính quay trái. Chú đảo sang phải, nó quay theo. Cô Ba ném xôi dính ống kính. Lúc hình mờ đi, số người xem tụt xuống và trùm bé hẳn lại. Cột đổ, hắn giành luôn điện thoại của Cô Ba để tự quay.
3. **Đánh Vua Câu View.** Đòn Hợp lực đánh vỡ giáp. Một dòng chữ hiện ra. “300 người muốn xem lại.” Thanh máu lập tức đầy. Trùm hắng giọng, chỉnh lại áo giáp rồi diễn lại cảnh vừa chết y hệt, lần này còn lăn thêm hai vòng. Cô Ba giật lấy camera bằng một nắm xôi.

> **Vua Câu View** — Còn một người coi là ta còn sống!
>
> **Cô Ba** — Nghe rõ hông cả nhà? Ba trăm phần xôi, xuống lấy liền, cô cho thêm chả!
>
> **Chú Sáu** — Chả đâu ra?
>
> **Cô Ba** — Đi mua!

4. **Giao xôi, kéo khách ra khỏi live.** Hứng đơn 10 hoặc 50 phần, né mộc HUỶ. Mỗi đơn giao xong, người xem biến thành hàng người cầm muỗng dưới phố. Khi đơn cuối hoàn tất, bộ đếm vẫn kẹt ở **1**. Nhạc tắt. Từ túi áo tím vang lên giọng trùm trễ nửa giây.

> **Cô Ba** — Má! Má còn coi hả?
>
> **Bà Tư** — Thì phải coi nó chết thiệt chưa chứ!

Hiện **ĐỔI SANG BÀ TƯ**. Bà nhét điện thoại xuống để rảnh tay bắt dép. **0 người xem.** Trùm co lại thành một chấm đỏ rồi tắt phụt.

### Kết

Máy quay trở về góc cũ. Nồi xôi sạch trơn. Cô Ba nhìn dòng **ĐÃ BÁN 300** rồi mới nhớ ra mình quên nói giá.

**Sau danh đề.** Điện thoại báo có đánh giá đầu tiên. “Một sao. Đang tới khúc hay thì kêu xuống ăn.” Người đánh giá là Bà Tư.

**Để chơi mượt.** Màn 3 chỉ diễn trò hồi máu một lần rồi chuyển ngay qua bán xôi. Màn 4 để Bà Tư ở ngoài khung hình cầm điện thoại, ba người kia giao hàng. Giao đủ 300 phần thì lần bấm đổi kế tiếp luôn gọi được bà. Hình chiếc điện thoại rung là manh mối cho người tắt tiếng.

**Gợi hứng.** Trong [thảo luận của r/Marvel](https://www.reddit.com/r/Marvel/comments/1ynhf3v/avengers_doomsday_official_release_discussion/), có người muốn nhìn thấy dân thường làm gì giữa thảm hoạ và thấy công sức cả đội thật sự tác động đến trận đánh. Ở đây, khán giả vừa nuôi trùm vừa có thể bỏ hắn đi ăn xôi.

---

## 4. Ai hốt ba trăm ngàn?

*Trinh thám hài. Phương án sát bản gốc nhất, giữ nguyên bọ, cột, Vua Mất Sóng, Hoá Đơn và mốc 300K.*

### Mở màn

21 giờ. Mạng bị cắt. Tờ Hoá Đơn nhảy lên màn hình chòi bảo vệ. **NỢ 300K.** Nó chiếu thẳng cảnh Chú Sáu móc phong bì tiền mạng khỏi khe thu tiền rồi lên xe chạy mất. Ngoài trời mưa, một giọt nước trên yên xe bay lên.

> **Ông Chín** — Sáu! Mày coi cho kỹ. Đúng mày hông?
>
> **Chú Sáu** — Đúng xe, đúng áo, đúng cái tướng nghèo của tui luôn.
>
> **Bà Tư** — Rồi tiền đâu?
>
> **Chú Sáu** — Tui vừa bỏ vô cái khe đó mà!

### Bốn màn

1. **Hạ 20 bọ xoá chứng cứ.** Bọ ăn dần đoạn phim camera cũ trong chòi. Bà Tư cứu được ba khung hình. Ở khung cuối, một cục xôi dưới đất vừa nhảy trở vào nồi. Cô Ba đòi coi lại.
2. **Phá cột phát hình giả.** Chú Sáu chở Cô Ba đuổi theo tín hiệu. Cột đổ, lộ hai đường truyền. Hình đang chạy trên phố có mưa bay lên. Hình từ chòi bảo vệ có mưa rơi xuống. Cả hai đều quay cùng một phút.
3. **Bóc giáp Vua Mất Sóng.** Ông Chín nhận ra tiếng rè của Cục Phát Cũ ông vẫn dùng để xem camera. Hoá Đơn đã nhốt nó trong vỏ sắt, bắt phát đi phát lại đoạn phim kia. Giáp vỡ, máy trả băng về đúng chiều. Chú Sáu bỏ phong bì vào khe. Tờ Hoá Đơn thò tay xuống dưới, cuỗm gọn.

> **Cô Ba** — Xôi tui có dính cỡ nào cũng đâu tự leo vô nồi!
>
> **Hoá Đơn** — Quý khách đã đóng tiền. Vui lòng... đóng thêm lần nữa.
>
> **Bà Tư** — Để bà đóng cho. Đóng cái mộc lên mặt mày!

4. **Thu hồi đủ 300K.** Tiền tuôn khỏi túi Hoá Đơn. Hứng từng tờ 10K, 50K và phá mộc PHẠT. Cục Phát Cũ kéo tờ 50K đầu tiên về ngay tay người chơi. Mỗi tờ thu lại được kẹp vào biên lai. Đủ 300K, máy đóng dấu **ĐÃ THU** đè lên mặt trùm và chuyển tiền thẳng tới nhà mạng.

### Kết

Wi-Fi sáng. Ông Chín nắn nót viết lên bảng tin “Chú Sáu chưa từng lấy của ai một đồng”. Chú Sáu đọc đi đọc lại, gật gù rồi lấy bút gạch dưới hai chữ “một đồng”.

**Sau danh đề.** Ông Chín tua tiếp băng đúng chiều. Chú Sáu đi ngang chòi, nhìn trái nhìn phải, xách luôn cái ghế nhựa.

> **Chú Sáu** — Khúc đó chú cho chạy ngược giùm con.

**Để chơi mượt.** Dùng ba hình tĩnh thay đoạn phim. Vẽ giọt mưa và viên xôi đi ngược lên để người chơi tự phá án trước Cô Ba. Giữ nguyên cách tính tiền, đổi chữ ĐÃ GÓP thành THU HỒI. Cho Cục Phát Cũ xuất hiện ngay lúc tờ 50K đầu tiên rơi.

**Gợi hứng.** [Thảo luận trên SuperHeroHype](https://forums.superherohype.com/threads/avengers-doomsday-general-news-discussion-thread.562399/page-229) bàn về việc tạo lòng tin từ những lần hợp tác trước để cú phản bội có sức nặng. Người trong hẻm tin chính cái màn hình vẫn giúp họ trông xe mỗi tối. Kẻ gian chỉ cần thay chiều phát.

---

## 5. Nhà mình hồi đó

*Kỳ ảo, tình cảm gia đình. Một trận đánh mà càng gần thắng, người chơi càng hiểu vì sao Bà Tư muốn dừng lại.*

### Mở màn

Trong danh sách Wi-Fi xuất hiện **NHÀ MÁ · ĐÃ LƯU**. Căn nhà đó đã bị dỡ mười năm. Bà Tư đưa tay chạm vào.

> **Giọng phụ nữ** — Tư ơi, vô ăn cơm con!

Bà Tư đứng im. Chiếc dép đang xoay rơi bộp xuống đất.

> **Cô Ba** — Ai kêu má vậy?
>
> **Bà Tư** — Ngoại con.

### Bốn màn

1. **Dẹp 20 bọ nhiễu hình.** Cứ hạ năm con, một mẩu của căn bếp xưa hiện ra giữa dãy phố. Cái lồng bàn xanh. Nồi cá kho. Quạt máy cụt một cánh. Sau cùng là dáng một người đang quay lưng xới cơm. Bà Tư bước lại gần.
2. **Phá cột ghi đè.** Căn bếp càng rõ, xe của Chú Sáu và gánh xôi của Cô Ba càng mờ. Cột đang lấy chỗ của hẻm hôm nay để dựng lại hẻm ngày trước. Cô Ba ném xôi đánh dấu cửa nhà mình. Cột gãy. Từ radio phát ra tiếng muỗng rớt, tiếng gọi ăn cơm, rồi đúng tiếng muỗng ấy rớt thêm lần nữa.
3. **Mở vỏ máy lưu hình.** Vua Mất Sóng dùng những khung phim gia đình làm giáp. Khi trúng đòn Hợp lực, hắn để lộ nhãn “NHÀ BÀ TƯ”. Đó là Cục Phát Cũ. Nó còn giữ tám giây cuối của một đoạn phim mà đêm nào bà cũng mở. Bà từng nói giá mà mình được ở trong tám giây ấy luôn.

> **Cục Phát Cũ** — Bà nói giá mà. Con tưởng bà nhờ con làm thiệt.
>
> **Bà Tư** — Hồi đó bả kêu ba lần. Bà mải coi phim, có thèm dạ đâu.

4. **Hứng đủ 8 giây phim.** Tám mảnh phim rơi giữa những dấu XOÁ. Mỗi mảnh lắp lại một giây âm thanh. Đủ tám mảnh, trò chơi tắt tự bắn. Bên trái màn hình là bếp xưa, bên phải là gánh xôi bên vệt xôi đỏ Cô Ba đã đánh dấu. Người chơi bước về một phía và đứng lại một giây để chọn. Không đếm ngược.

### Hai kết cho cùng một câu chuyện

**Bước vào bếp.** Má xới cơm, muỗng rơi. Bà Tư cúi xuống nhặt. Chiếc muỗng biến mất trong tay bà rồi rơi lại từ đầu. Ngoài cửa, gánh xôi đã mờ hẳn. Giữa tiếng rè có giọng Cô Ba gọi “Má ơi” ba lần. Lần thứ ba, màn hình tối. Để người chơi chọn lại ngay từ ngưỡng cửa.

**Bước ra hẻm.** Bà Tư vẫn quay vào bếp, chờ đúng lúc.

> **Má của Bà Tư** — Tư ơi, vô ăn cơm con!
>
> **Bà Tư** — Dạ!

Bà rút dây nối từ cục phát sang cột. Phim thu nhỏ về màn hình điện thoại, vẫn còn nguyên tám giây. Ngoài đường có tiếng gọi.

> **Cô Ba** — Má ơi...
>
> **Bà Tư** — Dạ!
>
> **Cô Ba** — Ủa, con mà má?

Hai mẹ con ngồi xuống bậc cửa, chia nhau gói xôi. Bà Tư lấy điện thoại ra. Lần đầu tiên bà bấm **QUAY**.

**Sau danh đề.** Hai tệp nằm cạnh nhau. “Má gọi đi ăn · 00:08” và “Ăn xôi với con Ba · 17:42”. Không cần thêm thoại.

**Để chơi mượt.** Cho tiếng muỗng đi kèm một chớp sáng ở mép nồi và phụ đề để người tắt tiếng cũng nhận ra đoạn phim đang lặp. Tại ngưỡng cửa, cả hai lựa chọn đều cần có nhãn và vòng xác nhận. Nếu dùng bản này, thay câu thắng “Có Wi-Fi lại rồi!” bằng “Đã lưu video”.

**Gợi hứng.** [Một bài viết lại động cơ phản diện trên r/Doomsdaytheories](https://www.reddit.com/r/Doomsdaytheories/comments/1yshluu/spoilers_two_small_changes_that_could_have_made/) đặt mong muốn đoàn tụ với gia đình cạnh cái giá người khác phải trả. Trong Hẻm 7, Cục Phát Cũ đã hiểu một lời ước rất đời thường theo nghĩa đen.

---

## Nên thử cảnh nào trước?

Dựng thử riêng đoạn cuối **Ông Chín, hết ca rồi!** bằng hình và tiếng có sẵn. Cho Ông Chín bước ra, bẻ ngang tiếng còi, làm sáng ô Bà Tư, hiện chữ **ĐỔI CA**. Để một người chưa đọc kịch bản chơi. Nếu họ tự bấm đổi người và nín lại chờ tiếng ngáy, đoạn kết đã làm được việc. Nếu họ chỉ lo né đạn, hãy giữ chậm khung hình lâu hơn và cho tia sét bám theo vị trí người trực.

Nếu cần ra bản mới nhanh, chọn **Ai hốt ba trăm ngàn?**. Nếu ưu tiên cảnh giới thiệu bắt mắt, chọn **Hẻm 7 đụng Hẻm 7**. Mỗi bản chỉ cần một đoạn kết chính. Cảnh Vua Hết Pin của bản cũ có thể để dành cho phần tiếp theo.

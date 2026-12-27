# Cẩm nang video ngắn

Loạt "Sẽ ra sao nếu..." dùng để đăng TikTok, YouTube Shorts và Reels. Tệp nằm trong `video/out/`, khổ dọc 1080 × 1920, 60 hình mỗi giây, có lời tiếng Việt, nhạc phim riêng cho từng tập và phụ đề gắn sẵn trong hình.

## Bảy tập, xếp theo thứ tự nên đăng

| Thứ tự | Tệp | Dài | Nội dung |
|---|---|---|---|
| 1 | `hem7-01-bua-sam.mp4` | 23 giây | Bà Tư ném búa Thần Sấm, Tiến Sĩ Đùm đỡ bằng hai ngón tay. Bà cởi dép. |
| 2 | `hem7-05-dep-dau-bua.mp4` | 27 giây | Dép đấu búa. Đổi thế dẫn 14 lần, bên thắng còn 9 máu. |
| 3 | `hem7-02-gang-vo-cuc.mp4` | 19 giây | Bà Tư đeo găng vô cực, búng tay, một nửa đống chén dơ biến mất. |
| 4 | `hem7-07-trum-hai-ngon.mp4` | 18 giây | Cảnh chơi thật ở truyện 07 xen cảnh dựng, kết bằng lời mời chơi. |
| 5 | `hem7-04-dau-phi-thuyen.mp4` | 18 giây | Tiến Sĩ Đùm đậu phi thuyền trước hẻm, Ông Chín thu năm ngàn. |
| 6 | `hem7-06-bon-phe.mp4` | 27 giây | Dép, búa, xôi, hai ngón cùng vào sân. Kẻ yếu nhất sống sót với 2 máu. |
| 7 | `hem7-03-anh-nhen.mp4` | 18 giây | Anh Nhện về hẻm, không có nhà cao tầng để đu. |

Tập 1 đi đầu vì cảnh Doom chặn đòn của Thor chỉ bằng tay là meme nóng nhất của *Avengers: Doomsday*, phim đang chiếu rạp từ 18/12/2026. Meme nguội nhanh, nên đăng tập 1 càng sớm càng tốt.

## Ảnh bìa

Mỗi tập có hai ảnh trong `video/out/bia/`: `bia-<tập>-doc.jpg` (1080 × 1920) và `bia-<tập>-ngang.jpg` (1280 × 720). Bìa nào cũng theo một khuôn, để nhìn vào là biết cùng một loạt:

1. **Chữ lớn "Nếu...?!"** đặt ra một chuyện vô lý, một dòng vàng một dòng trắng.
2. **Ảnh game nghiêng trong khung trắng** cho thấy chuyện đó đang xảy ra, nhưng đáp án bị bôi đen hoặc gắn dấu hỏi. Tập 3 và tập 5 thì dừng ngay trước lúc có kết quả.
3. **Huy hiệu đỏ** ghi số tập theo thứ tự đăng.
4. **Thanh vàng** hỏi thêm một câu ngắn.
5. **Logo Hẻm 7 Avenjer** ở góc trên trái, lấy từ `video/logo/`. Màu logo của từng tập là ô cuối trong bảng `CHU`.

Ở bản dọc, mọi thứ nằm trong vùng 3:4 ở giữa, nên ứng dụng có cắt ảnh theo tỉ lệ đó cũng không mất chữ. Tiêu đề hé thêm một nửa chứ không chép lại chữ trên bìa, nên hãy dùng đúng cặp ở dưới.

- **Shorts:** tải ảnh dọc lên lúc đăng, hoặc sau đó mở video trong ứng dụng YouTube Studio và bấm biểu tượng bút chì. Tính năng này mới mở rộng, tài liệu các nơi chưa thống nhất, nên nếu máy bạn chưa có thì chọn khung hình đầu tiên của video.
- **TikTok:** ở bước đăng, chọn ảnh bìa. Nếu ứng dụng chỉ cho chọn khung hình, cũng dùng khung đầu tiên.
- **Ảnh ngang:** cho video YouTube dài, bài Facebook hoặc trang giới thiệu.
- Ảnh bìa hiện ở trang kênh và kết quả tìm kiếm. Trên bảng tin lướt, khung đầu của video mới là thứ người ta thấy.

Dựng lại bìa: `node video/bia.cjs` hoặc `node video/bia.cjs 05-dep-dau-bua`. Nếu kênh đã đăng 10 tập trước đó, thêm `--so=11` để loạt này đánh số từ 11 tới 17. Chữ của từng bìa nằm trong bảng `CHU` ở đầu tệp. Lệnh này cần Chrome hoặc Edge để ghép chữ; máy chưa cài phông Montserrat thì chữ sẽ đổi sang phông khác.

## Logo

Logo kim loại kiểu phim nằm trong `video/logo/`, đều là PNG nền trong suốt, đặt lên nền nào cũng được:

| Tệp | Dùng khi |
|---|---|
| `logo-xanh.png`, `logo-lua.png`, `logo-bac.png`, `logo-tim.png` | Cần tên đầy đủ "Hẻm 7 Avenjer" |
| `huy-hieu-<màu>.png` | Chỗ nhỏ: ảnh đại diện, góc video. Chiếc dép có quai hình số 7 |
| `logo-neu-ba-cam-bua.png` | Truyện 07 và loạt "Nếu..." |
| `logo-neu-ba-cam-bua-ngay.png` | Áp phích hoặc trailer có ngày ra mắt |

Làm logo cho truyện hoặc tập mới:

```bash
node video/logo.cjs --phu="NGÀY HẾT PIN" --ngay="THÁNG 1 2027" --mau=lua --ten=logo-ngay-het-pin
```

Câu phụ nên dưới 20 chữ cái, dài hơn thì tự thu nhỏ. Bỏ `--ngay` nếu không cần dòng ngày. Màu có `xanh`, `lua`, `bac`, `tim`. Lệnh cần Chrome hoặc Edge và hai phông Big Shoulders Display, Montserrat.

## Nội dung đăng chép sẵn

Thứ tự dưới đây là thứ tự nên đăng. Đặt link game vào trang cá nhân trước, vì tập trùm có câu "link ở trang cá nhân".

### 1. Búa Thần Sấm

Tệp `hem7-01-bua-sam.mp4`, bìa `bia-01-bua-sam-doc.jpg` ("NẾU BÀ TƯ CẦM BÚA?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Kẻ đứng trong bóng tối chỉ cần đúng hai ngón tay… 🔨
```
Lời đăng TikTok:
```
Búa Thần Sấm mà hắn đỡ như đỡ ly trà đá 🧊
Coi tới lúc bà cởi dép nha.
Theo bạn, món nào trong nhà má bạn đáng sợ hơn cả búa?
#hem7 #doomsday #pixelart #haihuoc #gameviet
```
Bình luận ghim:
```
Bà Tư nên cầm món gì ở tập sau? Món nào nhiều tim nhất là lên phim.
```

### 2. Dép đấu búa

Tệp `hem7-05-dep-dau-bua.mp4`, bìa `bia-05-dep-dau-bua-doc.jpg` ("NẾU DÉP ĐẤU BÚA?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Chọn phe trước đi, tới giây cuối mới biết ai gục 👀
```
Lời đăng TikTok:
```
Chọn phe TRƯỚC khi coi, đổi phe giữa chừng là ăn gian 👀
🩴 Dép hay 🔨 Búa?
Gửi cho đứa bạn hay chọn sai phe nhất.
#hem7 #pixelart #battle #gameviet #haihuoc
```
Bình luận ghim:
```
Trận sau ai đấu với ai? Ghi "A vs B", cặp nhiều tim nhất vào sân.
```

### 3. Găng vô cực

Tệp `hem7-02-gang-vo-cuc.mp4`, bìa `bia-02-gang-vo-cuc-doc.jpg` ("NẾU BÀ BÚNG TAY?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Một nửa thứ này biến mất, và ai cũng muốn được như bà 🧤
```
Lời đăng TikTok:
```
Một nửa vũ trụ sắp biến mất. Bà Tư: "Kệ."
Cho bạn búng đúng một cái, bạn xoá một nửa cái gì?
#hem7 #pixelart #haihuoc #ruachen #gameviet
```
Bình luận ghim:
```
Tui trước: một nửa hoá đơn tiền điện. Tới bạn 👇
```

### 4. Trùm hai ngón

Tệp `hem7-07-trum-hai-ngon.mp4`, bìa `bia-07-trum-hai-ngon-doc.jpg` ("NẾU ĐÁNH GÌ CŨNG ĐỠ?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Tui thử từng món một, tới món cuối thì hắn hết đỡ 😭
```
Lời đăng TikTok:
```
Xôi: chặn. Còi: chặn luôn.
Còn đúng một món hắn không đỡ nổi 😭
Game tụi mình tự làm, chơi miễn phí trên web. Bạn hạ hắn mất mấy mạng?
#hem7 #indiegame #gameviet #pixelart #gamemienphi
```
Bình luận ghim:
```
Hạ được trùm thì khoe điểm ở đây. Link chơi ở trang cá nhân.
```

### 5. Đậu phi thuyền

Tệp `hem7-04-dau-phi-thuyen.mp4`, bìa `bia-04-dau-phi-thuyen-doc.jpg` ("NẾU UFO ĐẬU HẺM?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Chú giữ xe không hề sợ, chú chỉ đưa ra một tờ giấy 🛸
```
Lời đăng TikTok:
```
Có cả đa vũ trụ mà không có tiền lẻ gửi xe 💀
Hẻm nhà bạn gửi xe bao nhiêu? Có thối tiền không?
#hem7 #guixe #haihuoc #pixelart #gameviet
```
Bình luận ghim:
```
Không có tiền lẻ, chú thối bằng kẹo: chịu hay không chịu?
```

### 6. Bốn phe

Tệp `hem7-06-bon-phe.mp4`, bìa `bia-06-bon-phe-doc.jpg` ("NẾU CHỈ 1 PHE SỐNG?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Đoán trúng người cuối cùng đứng vững, tui phục bạn 🏆
```
Lời đăng TikTok:
```
Dép, búa, xôi, hai ngón tay. Chỉ một phe đi ra 🏆
Ghi phe bạn chọn trước giây thứ 5, không sửa bình luận nha.
#hem7 #battle #pixelart #gameviet #indiegame
```
Bình luận ghim:
```
Ai đoán trúng từ đầu thì điểm danh. Nói thật nghen 😏
```

### 7. Anh Nhện

Tệp `hem7-03-anh-nhen.mp4`, bìa `bia-03-anh-nhen-doc.jpg` ("NẾU NHỆN VỀ HẺM?!"), khung dự phòng: khung đầu tiên.

Tiêu đề Shorts:
```
Không có nhà cao tầng để đu, ảnh phải đi bằng gì? 🕸️
```
Lời đăng TikTok:
```
Quen đu nhà chọc trời, về hẻm chỉ còn dây điện 😭
Nhà cao nhất xóm bạn mấy tầng?
#hem7 #xeom #ketxe #haihuoc #pixelart
```
Bình luận ghim:
```
Anh Nhện nên đi gì cho lẹ: xe ôm, xe buýt hay đi bộ?
```

### Dùng cho mọi tập

Mô tả Shorts, dán dưới mỗi video:
```
Hẻm 7 Avenjer: game pixel Việt Nam, chơi miễn phí trên trình duyệt. Link ở trang kênh.
#hem7 #pixelart #gameviet
```

Câu trả lời mẫu, để mỗi bình luận kéo thêm một bình luận:

| Người xem viết | Trả lời |
|---|---|
| "Dép thắng là cái chắc" | "Tự tin vậy, tập sau cho dép đấu với chổi lông gà, bạn theo ai?" |
| "Xin trận A vs B" | Trả lời bằng video trận đó, ghi tên người xin trong lời đăng |
| "Game gì vậy?" | "Hẻm 7 Avenjer, chơi miễn phí trên web, link ở trang cá nhân. Chơi xong khoe điểm nha!" |
| "Vô lý quá" | "Dép má có bao giờ hợp lý đâu bạn 😭" |

Những điều nên giữ khi tự viết thêm:

- Câu hỏi phải trả lời được trong vài chữ, và ai cũng có chuyện để kể. Metricool xem hơn 2,3 triệu bài TikTok và thấy bài có câu hỏi nhận nhiều hơn 26% bình luận ([báo cáo TikTok 2026](https://metricool.com/tiktok-trends/)).
- Tối đa năm thẻ. Từ tháng 8/2025 nhiều nơi đưa tin TikTok giới hạn năm thẻ mỗi bài ([Planoly](https://www.planoly.com/blog/tiktok-5-hashtag-limit.md)), dù cũng có nguồn nói khác.
- Đừng lộ thứ đang bị che trên bìa ở tiêu đề, lời đăng hay bình luận ghim.
- Không có lời đăng nào bảo đảm viral. Nếu một tập yếu, đổi tiêu đề và bìa trước rồi mới nghĩ tới dựng lại video.

## Lịch đăng gợi ý

Mỗi ngày một tập trong bảy ngày, cùng một tệp cho cả TikTok và Shorts, vào khoảng 19 đến 21 giờ. Giờ này là phỏng đoán theo thói quen xem buổi tối, nên đổi theo số liệu của kênh sau tuần đầu. Hãy tải thẳng tệp gốc lên từng nền tảng, đừng tải lại bản có dấu TikTok sang Shorts.

Trong giờ đầu, trả lời bình luận nhiều nhất có thể. Khi có người xin cặp đấu, dùng chức năng trả lời bằng video rồi đăng trận đó. Đây là nguồn ý tưởng không cạn, và dựng một trận mới chỉ mất vài phút.

## Vì sao video được làm như vậy

Các quy tắc dưới đây lấy từ bài viết của những nơi bán công cụ hoặc dịch vụ video. Con số của họ không kèm dữ liệu gốc, nên hãy coi là giả thuyết để thử, không phải luật.

| Quy tắc | Cách loạt video áp dụng |
|---|---|
| Giữ người xem trong 1–2 giây đầu, không mở bằng logo | Khung đầu đã có câu hỏi "Nếu..." và cảnh mạnh nhất |
| Phần lớn người xem tắt tiếng | Mọi câu thoại đều có phụ đề lớn trong hình |
| Đổi cảnh vài giây một lần | Bốn tập hài đổi cảnh mỗi 1–3 giây |
| Xem lại nhiều lần được tính tốt | Khung cuối loé trắng rồi nối về khung đầu |
| Tránh vùng bị nút và tên kênh che | Phụ đề và mặt nhân vật nằm ngoài khoảng một phần năm phía dưới |
| Hỏi một câu cụ thể thay vì "nhớ theo dõi" | Bình luận ghim luôn hỏi một điều trả lời được trong vài chữ |

Các nguồn không thống nhất về độ dài: có nơi khuyên 7–15 giây cho TikTok, có nơi khuyên 30–45 giây cho Shorts. Loạt này nằm ở 18–27 giây, tức là có cả hai để so sánh.

Nguồn: [Indie Viral](https://www.indieviral.com/blog/tiktok-for-indie-game-developers/), [Socialync](https://www.socialync.io/blog/youtube-shorts-algorithm-2026), [presskit.gg](https://presskit.gg/field-guides/tiktok-indie-game-marketing), [game-developers.org](https://game-developers.org/indie-game-steam-wishlists-sources). Về meme: [Dexerto](https://www.dexerto.com/tv-movies/doctor-doom-catches-thors-hammer-in-thrilling-avengers-doomsday-trailer-3353252/), [Black America Web](https://blackamericaweb.com/2026/07/22/funniest-tweets-memes-reactions-highly-anticipated-avengers-doomsday-trailer/), [Kakameme](https://www.kakameme.com/meme-library/doctor-doom-blocking-thor-s-stormbreaker-avengers-doomsday-bd20b2).

## Đọc số liệu sau tuần đầu

| Dấu hiệu | Việc nên làm |
|---|---|
| Nhiều người rời đi trong 3 giây đầu | Đổi câu hỏi và khung đầu, giữ nguyên phần còn lại rồi đăng lại |
| Rời đi giữa chừng | Cắt cảnh ngay trước chỗ đồ thị rơi |
| Xem hết nhưng ít bình luận | Đổi câu hỏi ghim, cho hai lựa chọn rõ ràng |
| Đấu trường hơn hẳn tập hài, hoặc ngược lại | Tuần sau làm loại thắng gấp đôi loại thua |
| Nhiều lượt xem mà ít người vào chơi | Ghim link game ở bình luận, thêm bảng "chơi miễn phí" sớm hơn |

## Ý tưởng cho đợt sau

1. Bà Tư giữ cây kéo của Tử Thần Selfie thì sao?
2. Người khổng lồ xanh ăn xôi Cô Ba: hết giận vì no.
3. Người Sắt sạc giáp bằng ổ cắm của hẻm, hoá đơn tiền điện là trùm cuối.
4. Phù thủy mở cổng không gian để khỏi kẹt xe, mở nhầm ra chợ.
5. Tiến Sĩ Đùm quay lại xin việc giữ xe với Ông Chín.
6. Đấu trường "dép đấu hai ngón": dép thắng hơn tám trên mười trận, hợp để hỏi "có ai dám cược hai ngón không".
7. Người xem đặt tên một võ sĩ mới, tuần sau võ sĩ đó vào sân.

Mỗi ý tưởng tập hài cũng làm được thành màn chơi, như truyện 07 đi ra từ tập 1.

## Dựng lại hoặc làm tập mới

Cần Node.js, ffmpeg và bộ mẫu nhạc cụ. Đặt ffmpeg vào `video/cong-cu/ffmpeg.exe`, hoặc thêm `--ffmpeg=đường dẫn`. Bộ mẫu nặng khoảng 330 MB, chỉ tải một lần. Cả hai không nằm trong git.

```powershell
node video/tai-mau.cjs
npm run video -- tat-ca
npm run video -- 05-dep-dau-bua,06-bon-phe --may=5
npm run video -- --xem 01-bua-sam xem-thu.png
```

`--may` là số phần dựng cùng lúc, nên để ít hơn số luồng của máy một chút. Thêm `--khong-thoai` để bỏ giọng nói, khi muốn tự lồng tiếng hoặc ghép nhạc đang thịnh hành trong ứng dụng.

Tìm trận đấu mới:

```powershell
node video/dau-truong.cjs dep,ngon --moi
```

Lệnh này thử 400 trận, in tỉ lệ thắng và những trận sát nút nhất, kèm dòng khai báo để dán vào cuối `video/dau-truong.cjs`. Kết quả do mô phỏng quyết định, không dàn xếp. Video chỉ chọn trận gay cấn để đăng.

| Tệp | Việc |
|---|---|
| `video/tap.cjs`, `video/tap-1.cjs` … `tap-7.cjs` | Danh sách tập, kịch bản và cảnh quay từng tập |
| `video/dau-truong.cjs` | Võ sĩ, luật đấu và mô phỏng |
| `video/thoai.json` | Lời thoại và giọng của từng nhân vật |
| `video/giong.py` | Đọc lời bằng VieNeu-TTS chạy trên máy, chọn bản rõ nhất |
| `video/phoi.cjs` | Bản phối của từng tập, viết theo nhịp |
| `video/dan-nhac.cjs`, `video/nhac.cjs` | Dàn nhạc, tiếng động và trộn tiếng |
| `video/phim.cjs`, `video/phong.cjs`, `video/san-khau.cjs` | Máy quay, ánh sáng, hậu kỳ, phông nền, diễn viên |
| `video/phu-de.cjs` | Phụ đề |
| `video/bia.cjs` | Ảnh bìa dọc và ngang |
| `video/logo.cjs` | Logo kim loại, đổi được câu phụ, ngày và màu |

## Hình và nhạc làm theo kiểu phim

- Mọi cảnh chạy trên nhịp 150: một nhịp là 24 khung hình, nên cú đánh, cắt cảnh và trống rơi cùng lúc.
- Trước đòn lớn nhất luôn có một khoảng lặng: nhạc tắt, máy quay chậm, chỉ còn tim đập. Đòn đánh vì vậy nghe to hơn mà không cần vặn to.
- Khung đánh hai màu chỉ dài hai tới sáu khung hình. Đừng kéo dài hoặc lặp dồn dập, vì nháy sáng nhiều gây khó chịu và có hại cho người nhạy cảm với ánh sáng.
- Bà Tư có chủ đề ngũ cung bằng kèn cor và đàn tranh. Tiến Sĩ Đùm có chủ đề bò nửa cung ở quãng trầm.
- Mẫu nhạc cụ thật lấy từ VSCO 2 Community Edition và Versilian Community Sample Library, giấy phép CC0: dùng được cả khi kiếm tiền, không bắt buộc ghi công.

## Trước khi bật kiếm tiền

- Chưa xác minh giấy phép thương mại của từng giọng trong VieNeu. Đăng để giới thiệu game thì rủi ro thấp hơn, còn chạy quảng cáo hoặc bật kiếm tiền thì nên hỏi tác giả giọng, hoặc tự lồng tiếng.
- Hình vẽ, tên nhân vật, nhạc và tiếng động là của game, không lấy từ phim. Dù vậy tên "Avenjer" và các màn nhại vẫn gợi tới thương hiệu Marvel. Đừng ghép cảnh phim, nhạc phim, logo hay ghi là sản phẩm chính thức.
- Nếu nền tảng hỏi về nội dung do AI tạo, giọng nói trong video là giọng tổng hợp.

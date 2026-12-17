# Checklist kiểm tra in thử và máy thật

Các bước cuối trước khi ra mắt (`T-25`). Mỗi buổi gộp vài task trong backlog để bạn làm một lượt.

- **Trang thật:** https://dating-app.duy18namdinh.workers.dev
- **Cách ghi:** đánh `x` vào ô đạt, ví dụ `- [x]`. Ô không đạt thì để trống và ghi một dòng vào phần **Lỗi** cuối buổi. Ảnh và video lưu vào `docs/qa/screens/`.
- **Thứ tự nên làm:** Buổi 0 → 1 → 2 → 3 → 4. Buổi 1 (in) là quan trọng nhất.

## Phần Claude đã kiểm tra tự động (07/12/2026)

Chạy trên bản build cục bộ (code giống `main` tại `18da2c1`). Điện thoại là **giả lập** bằng Edge (kích thước và cảm ứng của iPhone 13, Pixel 7), không phải Safari hay máy thật. Không cần đăng nhập, không ghi dữ liệu production.

**File PDF bản in thử** (mẫu Mời cưới, Tết đỏ, Tỏ tình):

| Kiểm tra | Kết quả |
|---|---|
| 2 trang A4 (210 × 297 mm), có cài sẵn "không co giãn" và "lật theo cạnh dài" | ✅ |
| Thiệp đặt 109 × 78 mm = 105 × 74 mm + 2 mm tràn lề mỗi bên | ✅ |
| Mặt sau nằm đúng sau lưng mặt trước khi lật cạnh dài (lệch 0,00 mm trong file) | ✅ |
| Mã QR ở mặt sau giải mã được, mở đúng trang mẫu; QR rộng khoảng 17 mm | ✅ |
| QR bản in **thử** của mẫu con (ví dụ Tết đỏ) mở trang mẫu chung của dịp (`/xem-thu/holiday`), không mở đúng mẫu Tết | ✅ đã sửa: QR bản thử mở đúng mẫu đang dùng (kiểm trên 4 mẫu) |

**Giả lập điện thoại** (iPhone 13 và Pixel 7, mỗi máy một lượt):

| Kiểm tra | Kết quả |
|---|---|
| 15 trang xem thử mở phong bì được, cuộn hết trang không tràn ngang, không lỗi JavaScript | ✅ cả 2 |
| Xoay ngang (mẫu cưới, Tết đỏ) không vỡ bố cục | ✅ cả 2 |
| Bật giảm chuyển động: không còn hoạt ảnh lặp; tắt: tuyết có chạy | ✅ cả 2 |
| Sửa chữ: hộp nhập ở đầu màn hình, ô nhập được focus | ✅ cả 2 |
| Bấm Xong: hộp đóng, focus về nút "Sửa chữ"; cả lần gõ là 1 bước Hoàn tác | ✅ cả 2 |
| Nút Quay lại đóng hộp sửa chữ | ✅ **đã sửa**: lỗi tái hiện được trên trang thật, đã kiểm lại trên production sau khi deploy (xem dưới) |
| Phóng to / Vừa màn hình bấm được | ✅ cả 2 |
| Trang web: focus ô nhập thì bảng mở toàn màn hình | ✅ **đã xác minh live trên production (17/12/2026)** trên `390×844` — xem [bao-cao-prelaunch.md](bao-cao-prelaunch.md) |

**Lỗi nút Quay lại (đã sửa, đã kiểm trên production):** sau khi sửa chữ và bấm **Xong** một lần, lần mở hộp tiếp theo bấm Quay lại của Android không đóng hộp; bấm thêm lần nữa thì rời trình soạn. Nguyên nhân: cờ "bỏ qua lần lùi do app gọi" không được tắt. Đã sửa bằng `src/lib/editor/own-back.ts`, có 4 unit test.

**Không tự động được** (vẫn cần bạn): in giấy thật, gấp phong bì, quét QR trên giấy, Safari thật, bộ gõ Telex/VNI thật, nhạc phát trên điện thoại, kéo thả bằng ngón tay, hiệu ứng mượt trên máy tầm trung, app nhúng Zalo/Messenger, RSVP và `?to=` trên thiệp đã xuất bản.

## Thiết bị dùng để thử

| | Tên máy / phiên bản |
|---|---|
| Máy tính + trình duyệt | |
| iPhone + iOS (Safari) | |
| Android tầm trung + Android (Chrome) | |
| App có trình duyệt nhúng (Zalo hoặc Messenger) | |
| Máy in (phun / laser) + loại giấy (gsm) | |

---

## Buổi 0. Chuẩn bị (10 phút, máy tính)

- [ ] Đăng nhập trên trang thật.
- [ ] Tạo **1 thiệp thử** từ mẫu **Mời cưới** (có RSVP, đếm ngược, nhạc). Sửa tên thành chữ của bạn và đổi hết chữ mẫu.
- [ ] Bấm **Xuất bản**, lưu lại link thiệp: `______________________`
- [ ] Ảnh QR xem trước hiện ra. Quét thử bằng camera điện thoại và mở đúng link.

Thiệp này dùng cho cả 4 buổi. Xóa nó ở cuối Buổi 4.

---

## Buổi 1. In, cắt, gấp, quét QR (`T-23A`), khoảng 45 phút

**Cần chuẩn bị:** giấy thường để in nháp, giấy bìa A4 180–200 gsm, kéo, dao rọc giấy, thước kim loại, băng keo hai mặt ≤ 5 mm hoặc keo khô, bút bi hết mực.

### In nháp (giấy thường)
- [ ] Trong thiệp thử, bấm **Tải PDF** và đọc hộp hướng dẫn in.
- [ ] Hộp thoại in đặt: A4, tỉ lệ **100% / Kích thước thực** (không chọn "Vừa trang"), **in 2 mặt, lật theo cạnh dài**.
- [ ] Đo giữa các **dấu cắt** của thiệp: đúng **105 × 74 mm** (lệch tối đa ±1 mm). Đo được: ____ × ____ mm
- [ ] Soi tờ giấy lên đèn: mặt trước và mặt sau thiệp **lệch nhau không quá 2 mm**. Lệch: ____ mm

Nếu máy in không tự in 2 mặt được với giấy dày: in trang 1, đặt lại tờ giấy, rồi in trang 2. Ghi lại cách đặt giấy đúng với máy của bạn: `______________________`

### In thật (giấy 180–200 gsm)
- [ ] Máy in kéo được giấy, không kẹt, không lem mực.
- [ ] Hai mặt vẫn lệch không quá 2 mm.
- [ ] Trên giấy **không có chữ hướng dẫn** nào bị in ra (bản in sạch).
- [ ] Cắt thiệp theo dấu cắt: cạnh gọn, không lẹm vào chữ hay QR.
- [ ] Cắt phong bì, miết bằng bút bi rồi gấp: giấy **không nứt** ở nếp gấp.
- [ ] Rạch khe ở nắp dưới, dán hai tai bên: phong bì đứng form, keo không lem ra ngoài.
- [ ] Thiệp bỏ vừa vào phong bì, nắp trên **cài được vào khe**.
- [ ] Mặt trước phong bì in đúng "Gửi [tên]".

### Quét QR trên giấy (mặt sau thiệp)
| Kiểm tra | iPhone | Android |
|---|---|---|
| Camera mặc định quét được ngay trong ~2 giây | [ ] | [ ] |
| Quét được ở khoảng cách 15–30 cm | [ ] | [ ] |
| Quét được dưới đèn vàng / trong phòng hơi tối | [ ] | [ ] |
| Mở đúng link thiệp | [ ] | [ ] |

Chụp ảnh bộ thiệp đã gấp xong lưu vào `docs/qa/screens/in-thu.jpg`. Ảnh này dùng được cho bài đăng Threads.

### In ở tiệm ảnh khổ 10×15 (`T-87`, cho người không có máy in giấy dày)
- [ ] Ở cửa sổ sau khi xuất bản (hoặc trang chi tiết thiệp trong **Thiệp của tôi**), bấm **Tải ảnh in ở tiệm ảnh (10×15)**. Gửi ảnh cho tiệm, dặn **in khổ 10×15, tràn viền, không cắt ảnh**.
- [ ] Ảnh in ra không mất chữ hay QR ở mép; hai vạch gập ngắn ở mép trái và phải vẫn còn thấy.
- [ ] Gập đôi theo vạch, mặt trước ra ngoài: lật thiệp lại thì mặt sau (có QR) đọc xuôi chiều.
- [ ] Quét QR trên ảnh in bằng camera: mở đúng link thiệp.

**Lỗi Buổi 1:**
-

---

## Buổi 2. Người nhận mở thư trên điện thoại (`T-49`, `T-23B`, `T-65`), khoảng 30 phút

Mở link thiệp thử. Làm cột iPhone trước, rồi Android.

| Kiểm tra | iPhone Safari | Android Chrome |
|---|---|---|
| Trang tải xong trong ~3 giây trên 4G | [ ] | [ ] |
| Mở phong bì (chạm con dấu / kéo nơ / vuốt xé / giữ tim) hoạt động | [ ] | [ ] |
| **Nhạc phát** ngay sau khi mở, có nút tắt / bật | [ ] | [ ] |
| Cuộn mượt, không giật, chữ không tràn ra ngoài màn hình | [ ] | [ ] |
| Đếm ngược hiện đúng ngày giờ | [ ] | [ ] |
| Ảnh kỷ niệm hiện đủ, không vỡ | [ ] | [ ] |
| Gửi **RSVP** thành công, có thông báo cảm ơn | [ ] | [ ] |
| Chủ thiệp thấy phản hồi vừa gửi trong **Thiệp của tôi** | [ ] | [ ] |
| Mở link có thêm `?to=Lan`: lời chào đổi thành tên "Lan" | [ ] | [ ] |
| Xoay ngang màn hình không vỡ bố cục | [ ] | [ ] |

**Trình duyệt nhúng:** gửi link qua Zalo hoặc Messenger rồi bấm mở bên trong app.
- [ ] Thiệp mở được, nhạc phát sau khi chạm.

**Mẫu xem thử** (`T-49`): mở trên cả 2 điện thoại và máy tính.
- [ ] `/xem-thu/confession`
- [ ] `/xem-thu/wedding`
- [ ] `/xem-thu/dinner`
- [ ] `/xem-thu/holiday`
- [ ] `/xem-thu/holiday-noel-snow`
- [ ] `/xem-thu/holiday-tet-red`

Không có chữ trong ngoặc `[...]`, không có trang lỗi.

**Link hồi âm** (`T-86`): thiệp cưới giữ dòng "Làm một lá thư miễn phí" ở cuối trang, nên cần thêm 1 thiệp ngắn từ mẫu **Tỏ tình** có điền **Tên người gửi**. Xuất bản rồi mở trên điện thoại:
- [ ] Cuối trang có dòng "Viết thư hồi âm cho [tên người gửi]".
- [ ] Bấm vào: mở trình soạn mẫu Tỏ tình, ô **Tên người nhận** đã điền sẵn tên đó.
- [ ] Xóa thiệp này cùng lúc với thiệp thử ở cuối Buổi 4.

**Ngôn ngữ trang người nhận** (`T-88`): dùng thiệp Tỏ tình ở trên.
- [ ] Đặt điện thoại sang tiếng Anh rồi mở thư: vẫn là tiếng Việt (vì thư viết tiếng Việt).
- [ ] Trong trình soạn chọn `Trang web → Phong cách → Ngôn ngữ trang người nhận → 日本語`, lưu lại, mở thư: nút và lời nhắc là tiếng Nhật, chữ Nhật không bị lỗi ô vuông.
- [ ] Đổi về `Tự động`, viết lời nhắn bằng tiếng Anh, lưu lại, mở trên điện thoại để tiếng Hàn (hoặc Nhật): nút và lời nhắc theo thứ tiếng của máy.
- [ ] Dán link vào Zalo / Messenger: tiêu đề xem trước đúng thứ tiếng.

**Hiệu ứng "Vuốt xé mép phong bì"** (`T-65`): đổi kiểu mở trong thiệp thử sang **xé phong bì**, xuất bản lại rồi mở trên điện thoại.
| Kiểm tra | iPhone | Android |
|---|---|---|
| Vuốt ngang mép trên: phong bì xé theo ngón tay | [ ] | [ ] |
| Nhấc tay giữa chừng: phong bì trở về hoặc mở hẳn, không kẹt | [ ] | [ ] |
| Nhạc phát ngay khi xé xong | [ ] | [ ] |

**Lỗi Buổi 2:**
-

---

## Buổi 3. Soạn thiệp trên điện thoại (`T-56`, `T-50`, `T-53`, `T-59`), khoảng 40 phút

Mở `/editor?template=confession` trên điện thoại. Đánh dấu cho cả 2 máy.

| Kiểm tra | iPhone | Android |
|---|---|---|
| Chạm đúp vào chữ: hộp nhập hiện ở đầu màn hình, bàn phím tự mở (hoặc mở sau 1 chạm) | [ ] | [ ] |
| Gõ "Tiếng Việt có dấu" bằng **Telex**: đúng dấu, con trỏ không nhảy | [ ] | [ ] |
| Gõ bằng **VNI**: đúng dấu | [ ] | [ ] |
| Bấm **Xong** đóng hộp; 1 lần Hoàn tác xóa cả đoạn vừa gõ | [ ] | [ ] |
| Android: nút **Quay lại** của máy đóng hộp nhập, không rời trang | — | [ ] |
| Chạm chọn được sticker nhỏ, chọn trúng phần tử nằm trên | [ ] | [ ] |
| Kéo phần tử: đi theo ngón tay, trang không cuộn theo | [ ] | [ ] |
| Chạm rồi nhấc tay: chỉ chọn, phần tử không bị dịch | [ ] | [ ] |
| Nút mũi tên dịch phần tử từng bước nhỏ | [ ] | [ ] |
| Phóng to 200% rồi **kéo để xem vùng khác** mượt (quay video) | [ ] | [ ] |
| **Các lớp**: chạm một dòng là chọn đúng phần tử | [ ] | [ ] |
| Mở bảng thuộc tính: vẫn thấy phần tử đang chọn | [ ] | [ ] |
| Tab **Trang web**: focus vào ô nhập thì bảng mở toàn màn hình, bàn phím không che ô (quay video) | [ ] | [ ] |
| Đóng bảng: xem trước cuộn tới phần vừa sửa | [ ] | [ ] |

**Trình duyệt nhúng** (Zalo hoặc Messenger): mở link `/editor` trong app.
- [ ] Sửa chữ được.
- [ ] Bấm Xuất bản hiện hướng dẫn mở bằng Chrome/Safari để dùng Google.

**Lỗi Buổi 3:**
-

---

## Buổi 4. Trình soạn web, hiệu ứng và mẫu (`T-61`, `T-73`, `T-64`), khoảng 40 phút

### Sửa trang web chỉ bằng bản xem trước (`T-61`)
Làm trên máy tính và 1 điện thoại, cho 4 mẫu: Tỏ tình, Mời cưới, Mời ăn, Sinh nhật.

| Kiểm tra | Máy tính | Điện thoại |
|---|---|---|
| Bấm vào một phần trong xem trước: có viền + nhãn, bảng mở đúng ô nhập | [ ] | [ ] |
| Gõ chữ: xem trước cập nhật, không nhảy vị trí cuộn | [ ] | [ ] |
| Ở chế độ Sửa, bấm nút Đồng ý / RSVP: chỉ chọn phần, **không** gửi | [ ] | [ ] |
| Bật **Bấm thử**: nút phản hồi như người nhận | [ ] | [ ] |
| Kéo đổi thứ tự phần, bật / tắt phần; Hoàn tác được | [ ] | [ ] |
| Sửa xong cả 4 mẫu mà không bị kẹt chỗ nào | [ ] | [ ] |

### Hiệu ứng (`T-73`, `T-64`)
Trong **Phong cách & Hiệu ứng**, bấm **Xem thử** từng hiệu ứng.
| Kiểm tra | Máy tính | iPhone | Android |
|---|---|---|---|
| Chữ hiện dần chạy mượt (quay video) | [ ] | [ ] | [ ] |
| Dải ảnh kiểu phim chạy mượt (quay video) | [ ] | [ ] | [ ] |
| Vòng đếm ngược chạy đúng (quay video) | [ ] | [ ] | [ ] |
| Tuyết rơi / pháo hoa không che và không chặn nút bấm | [ ] | [ ] | [ ] |
| Thẻ cào cào được bằng ngón tay | — | [ ] | [ ] |
| Android tầm trung không nóng máy, không giật sau 1 phút | — | — | [ ] |

**Giảm chuyển động.** Bật trên máy (iPhone: Cài đặt → Trợ năng → Chuyển động → Giảm chuyển động; Android: Hỗ trợ tiếp cận → Xóa hiệu ứng động), rồi mở lại thiệp thử.
- [ ] Nội dung hiện ngay, không có chuyển động tự chạy.
- [ ] Vẫn đọc và bấm được mọi thứ.

### Mẫu và thư cũ
- [ ] Lọc mẫu theo dịp trên trang chủ ở khổ điện thoại: một cột, không tràn.
- [ ] Đang sửa dở mà chọn mẫu khác: có hỏi xác nhận.
- [ ] Mở một **thiệp cũ** đã tạo trước 05/12 (nếu có): vẫn mở, sửa và tải PDF được.

### Dọn dẹp
- [ ] Xóa thiệp thử trong **Thiệp của tôi**. Link cũ không mở được nữa.

**Lỗi Buổi 4:**
-

---

## Nhạc nền (`C-04`, đã chốt 17/12/2026)

8 bài nhạc tích hợp sẵn trong `public/audio/` (`festive-1/2`, `fun-1/2`, `romantic-1/2`, `wedding-1/2` — `16 kHz · mono · 16-bit PCM`, độ dài 7.04s–13.44s, tổng `2.57 MB`) đã được chủ dự án chốt giữ nguyên cho bản ra mắt (nén `.mp3` có thể làm ở đợt tối ưu sau).

---

## Xong thì làm gì

Lưu file này (đã đánh dấu), rồi nhắn Claude **"đọc checklist"**. Claude sẽ:
- sửa các lỗi bạn ghi;
- cập nhật trạng thái các task `T-23A`, `T-49`, `T-56`, `T-61`, `T-73`, `T-23B` và các task "Chờ QA máy thật" trong backlog;
- chuẩn bị bước ra mắt (`T-25`).

## Phiên khách (T-89) — trên bản thật
- [ ] Cửa sổ ẩn danh: soạn thiệp, tải 1 ảnh, xuất bản mà không đăng nhập.
- [ ] Trang chủ hiện `Lưu tài khoản`; lưu bằng tên đăng nhập, thiệp vẫn còn trong `Thiệp của tôi`.
- [ ] Làm lại, lưu bằng `Liên kết với Google`.


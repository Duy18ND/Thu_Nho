# Bộ ra mắt Thư Nhỏ (`T-25`) & Checklist máy thật rút gọn

- **Production URL:** `https://dating-app.duy18namdinh.workers.dev`
- **Ảnh đính kèm bài đăng:** `docs/qa/screens/in-thu.jpg` (ảnh chụp bộ thiệp mini 105×74 mm + phong bì C7 đã gấp thật) + 1 clip 15 giây quay cảnh quét QR trên giấy mở phong bì phát nhạc.

---

## 1. Checklist máy thật & in ấn rút gọn (Chỉ những mục AI không thể làm thay — ~25 phút)

> Toàn bộ phần logic, unit test (420/420), build, CI, SonarCloud, bảo mật header, HTTP 404 và cron cleanup (`Daily cleanup`) đã được xác minh xanh. Bạn chỉ cần chốt các bước vật lý & thiết bị thật dưới đây trước khi bấm đăng bài:

### A. In giấy thật & quét QR (`T-23A` + `T-87`) — ~10 phút
- [ ] In thử **PDF 2 mặt (A4, 100% / Kích thước thực, lật cạnh dài)** trên giấy bìa **180–200 gsm**: không kẹt giấy, hai mặt lệch `<= 2 mm`, không có chữ hướng dẫn in ra giấy.
- [ ] Cắt thiệp **105 × 74 mm** (±1 mm), miết nếp gấp phong bì bằng bút bi không nứt giấy, bỏ vừa thiệp và cài nắp vào khe.
- [ ] Quét **QR mặt sau thiệp** bằng camera mặc định iPhone + Android ở khoảng cách 15–30 cm (cả dưới đèn phòng): mở đúng link trong ~2 giây.
- [ ] *(Tuỳ chọn cho người không có máy in)* In thử 1 ảnh **10×15 tràn viền** (`T-87`) tại tiệm ảnh, gập đôi theo vạch, quét QR mở đúng link.
- [ ] Chụp ảnh thành phẩm lưu vào `docs/qa/screens/in-thu.jpg`.

### B. Điện thoại thật (`T-49`, `T-50`, `T-53`, `T-56`, `T-59`, `T-64`, `T-65`, `T-73`, `T-23B`) — ~10 phút
- [ ] **iPhone Safari + Android Chrome:** mở 1 thiệp có nhạc + hiệu ứng **Vuốt xé mép phong bì** (`T-65`): vuốt xé mượt theo ngón tay, nhấc tay giữa chừng không kẹt, nhạc phát ngay sau khi mở.
- [ ] **Telex / VNI thật (`T-50`):** mở `/editor?template=confession`, chạm đúp sửa chữ tiếng Việt có dấu (Telex/VNI) không nhảy con trỏ; trên Android bấm nút **Quay lại** của máy đóng hộp nhập mà không rời trang.
- [ ] **Zoom 200% + kéo xem (`T-53`) & Bàn phím Trang web (`T-59`):** kéo mượt khi phóng to 200%; ở tab `Trang web`, chạm ô nhập liệu không bị bàn phím che.
- [ ] **In-app browser (Zalo / Messenger):** mở link thiệp nghe được nhạc; mở `/editor` bấm Xuất bản thấy hướng dẫn mở Chrome/Safari nếu chọn Google.
- [ ] **Android tầm trung (`T-64`, `T-73`):** bật hiệu ứng tuyết/pháo hoa/dải phim 1 phút không giật/nóng máy; bật Giảm chuyển động vẫn đọc & bấm tốt.

### C. Nhạc nền (`C-04`) — ✅ Đã chốt (17/12/2026)
- [x] Chốt giữ nguyên 8 tệp nhạc tích hợp sẵn trong `public/audio/` (`festive-1/2`, `fun-1/2`, `romantic-1/2`, `wedding-1/2` — `16 kHz · mono · 16-bit PCM`, tổng `2.57 MB`).
- [ ] *(Tối ưu sau ra mắt)* Nén `.wav` → `.mp3` (~80–120 KB/bài, nhẹ hơn ~70% trên 4G) khi cần.

---

## 2. Mẫu bài đăng ra mắt trên Threads (`T-25`)

### Phương án 1 — Kể chuyện tự nhiên + Demo phygital (Khuyên dùng)
> Mình mới làm xong một web nhỏ tên **Thư Nhỏ** — dành cho ai muốn tặng một lá thư vừa cầm được trên tay, vừa có nhạc và ảnh kỷ niệm trên màn hình 💌
>
> Cách dùng siêu đơn giản:
> 1. Chọn mẫu (tỏ tình, mời cưới, sinh nhật, Noel, Tết...) rồi sửa chữ, gắn ảnh, chọn nhạc nền — **không cần đăng nhập** vẫn xuất bản được ngay.
> 2. Tải PDF in 2 mặt trên đúng **1 tờ A4** (hoặc tải ảnh khổ 10×15 ra tiệm ảnh in), cắt và gấp thành phong bì mini + tấm thiệp nhỏ có chỗ viết tay.
> 3. Người nhận quét mã QR mặt sau thiệp để xé phong bì / bóc dấu sáp, nghe nhạc và nhắn hồi âm lại cho bạn.
>
> Miễn phí hoàn toàn. Bạn nào sắp tỏ tình, kỷ niệm hay mời bạn đi ăn thử làm một lá rồi cho mình xin góp ý với nhé ✨
>
> *(Đính kèm: ảnh `in-thu.jpg` + video 15s quét QR trên giấy)*

### Phương án 2 — Ngắn gọn, trực diện (Hợp clip dọc 15s)
> Tặng thư giấy nhưng quét mặt sau là hiện cả trang web có nhạc, ảnh kỷ niệm với nút hồi âm 💌
>
> Mình mới hoàn thiện **Thư Nhỏ**: soạn online miễn phí không cần tạo tài khoản, tải PDF in đúng 1 tờ A4 (hoặc ảnh 10×15 in tiệm), cắt gấp thành bộ thiệp mini 105×74 mm kèm phong bì.
>
> Ai muốn thử tự làm một lá thư tặng người thương ghé link dưới bình luận nha ✨

### Bình luận ghim ngay dưới bài đăng
> 🔗 Link web (miễn phí, không cần đăng nhập): https://dating-app.duy18namdinh.workers.dev
>
> Mẹo nhỏ để in đẹp nhất:
> - Có máy in: in 2 mặt trên giấy bìa A4 `180–200 gsm`, chọn tỉ lệ **100% / Kích thước thực** và **lật cạnh dài**.
> - Không có máy in: bấm nút **Tải ảnh in ở tiệm ảnh (10×15)**, dặn tiệm in tràn viền không cắt là gập đôi được ngay.
> - Hỗ trợ sẵn 5 ngôn ngữ trang người nhận (Việt / Anh / Trung / Nhật / Hàn) nếu bạn gửi cho bạn bè quốc tế 🌍
>
> Gặp lỗi trên máy nào cứ comment lại giúp mình sửa ngay nhé!

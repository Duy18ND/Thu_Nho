# Báo cáo QA Production Pre-Launch: 2026-12-17

- **Môi trường:** `https://dating-app.duy18namdinh.workers.dev` (Chrome DevTools isolated context `qa-prod-run`, không đăng nhập tài khoản cá nhân)
- **Phạm vi:** `T-49` (6 mẫu `/xem-thu/*` desktop + mobile), `T-59` (bảng sửa Trang web mở toàn màn hình trên mobile), `T-61` (sửa Trang web trực tiếp trên xem trước desktop), `T-89` (xuất bản phiên khách), `T-86` (link hồi âm), `T-88` (5 ngôn ngữ người nhận), `T-65` (xé phong bì), `T-87` (nút tải ảnh 10×15), `T-73` (`prefers-reduced-motion: reduce`), và dọn sạch thiệp thử xác minh HTTP `404`.

---

## 1. Kết quả kiểm thử live

### Suite A — Mẫu xem thử (`/xem-thu/[mau]`, `T-49`): **ĐẠT (6/6)**
Kiểm tra ở cả Desktop (`1366×900`) và Mobile (`390×844`, touch):

| Đường dẫn | HTTP | Lỗi JS | Chữ `[...]` | Tràn ngang mobile | Mở phong bì |
|---|---:|---:|---|---|---|
| `/xem-thu/confession` | 200 | 0 | Không | Sạch | ✅ Dấu sáp |
| `/xem-thu/wedding` | 200 | 0 | Không | Sạch | ✅ Dấu sáp |
| `/xem-thu/dinner` | 200 | 0 | Không | Sạch | ✅ Dấu sáp |
| `/xem-thu/holiday` | 200 | 0 | Không | Sạch | ✅ Kéo nơ |
| `/xem-thu/holiday-noel-snow` | 200 | 0 | Không | Sạch | ✅ Kéo nơ (nền tối, tuyết, dây đèn) |
| `/xem-thu/holiday-tet-red` | 200 | 0 | Không | Sạch | ✅ Vuốt xé phong bì |

### Suite B — Trình soạn Trang web Mobile & Desktop (`T-59`, `T-61`): **ĐẠT**
- **Mobile `390×844` (`/editor?template=confession`, `T-59`):** Chạm phần `Mở đầu` mở bottom sheet ~50%; focus ô nhập `Câu mở đầu` bảng tự mở gần toàn màn hình (`Thu còn nửa màn hình`), ô nhập nằm gọn nửa trên không bị che; đóng bảng `0` lỗi Console. *(Chốt mục còn sót từ lần test tự động 07/12/2026.)*
- **Desktop `1366×900` (`confession` & `wedding`, `T-61`):** Bấm phần trên xem trước hiện viền chọn + mở đúng bảng thuộc tính; ở chế độ Sửa (`Bấm thử` tắt) bấm `Đồng ý luôn` / `Nhất định sẽ tới` chỉ chọn phần, không gửi; bật `Bấm thử` nút tương tác như người nhận; tắt phần rồi bấm `Hoàn tác (Ctrl+Z)` khôi phục đúng.

### Suite C — Phiên khách & tính năng mở rộng (`T-89`, `T-88`, `T-86`, `T-65`, `T-87`, `T-73`): **ĐẠT**
- **5 ngôn ngữ (`T-88`):** Có đủ 6 lựa chọn (`Tự động`, `Tiếng Việt`, `English`, `中文（简体）`, `日本語`, `한국어`); đổi sang `日本語` bản xem trước đổi UI tức thì.
- **Vuốt xé phong bì (`T-65`):** Chọn được và mở mượt trên thiệp đã xuất bản.
- **Xuất bản phiên khách (`T-89`) & ảnh 10×15 (`T-87`):** Xuất bản không cần đăng nhập ra `/l/dp1toel104qc`; hộp thoại `Lá thư đã sẵn sàng` đủ mã QR xem trước, nút tải QR PNG / PDF / ảnh 10×15, và khung `Lưu thiệp vào tài khoản` / `Liên kết với Google`.
- **Cá nhân hóa `?to=Lan` & Link hồi âm (`T-86`):** Mở `/l/dp1toel104qc?to=Lan` hiện đúng `Gửi Lan`, tiêu đề `Lan ơi, bạn có một lá thư`; cuối trang có link `Viết thư hồi âm cho QA Minh` dẫn tới `/editor?template=confession&hoi-am=QA+Minh` và điền sẵn `Tên người nhận = QA Minh`.
- **Giảm chuyển động (`T-73`):** Bật `prefers-reduced-motion: reduce` mở thư mượt, đọc và bấm đầy đủ, `0` lỗi JS.
- **Dọn sạch dữ liệu thử:** Đã xóa thiệp `5fe779e2-6273-44a2-871b-35ca463db26f` và xóa phiên khách tạm; xác minh `/l/dp1toel104qc` trả **HTTP `404`** (`Không tìm thấy lá thư`), trang chủ quay về `Đăng nhập` / `Đăng ký`.

---

## 2. Lỗi phát hiện & đã khắc phục ngay trên nhánh `chore/pre-launch-polish`

| Mức độ | Vấn đề phát hiện khi QA live | Cách khắc phục đã áp dụng |
|---|---|---|
| **Trung bình** | Khi bấm **Xóa** trên `/thiep-cua-toi`, các `<Link>` trong card đồng thời kích hoạt RSC prefetch (`/thiep-cua-toi/[id]?_rsc=...`) gây chạm ngưỡng CPU Worker miễn phí (**Cloudflare Error 1102 / HTTP 503**), UI báo lỗi và giữ thẻ dù DB đã xóa. | Thêm `prefetch={false}` cho toàn bộ `<Link>` động trong `LetterCard` (`MyLetters.tsx`); bổ sung `ApiRequestError(status)` (`api.ts`), tự gỡ thẻ khi nhận `404` (`MyLetters.tsx`, `LetterDetail.tsx`) và tự đồng bộ lại danh sách khi gặp `5xx`. |
| **Thấp** | Tab `Trang web → Lời kết` chỉ sửa `Chữ ký` chứ chưa có ô `Tên người gửi` (`senderName`) — người dùng chỉ sửa ở tab `Trang web` không đặt được tên cho link hồi âm `T-86`. | Thêm ô `Tên người gửi (hiện trên phong bì & link hồi âm)` ngay trong `EndingFields` (`SectionFields.tsx`), nối thẳng `setWebConfig({ senderName }, "sender")`. |
| **Thấp** | Ở chế độ Sửa (`Bấm thử` tắt) trên máy tính, rê chuột qua nút `Cho suy nghĩ thêm xíu` vẫn kích hoạt hiệu ứng né chuột + dòng trêu. | Truyền `editing` từ `ScrollStory` sang `AcceptBlock` (`blocks.tsx`) và tắt `dodgeNo` khi `editing === true`. |
| **Thấp** | Mô tả bước 1 trang chủ vẫn ghi `"chỉ đăng nhập khi xuất bản"` (cũ so với `T-89`); form đánh giá thiếu `id`/`name`; `FloatingHearts` hơi chạm chữ phụ mobile; còn header `X-Powered-By`. | Đã cập nhật `page.tsx`, `CommunitySection.tsx`, `FloatingHearts.tsx`, `next.config.ts` và đồng bộ `.env.example`. |

# Báo cáo kiểm tra đăng nhập Google: 2026-12-17 13:01 (GMT+7)

- Trình duyệt: Google Chrome 151.0.0.0 (Windows x64)
- Tài khoản thử: `d***@gmail.com`

## Kết quả

| Bước | Kết quả đúng | Thực tế | Đạt? | Ảnh |
|---|---|---|---|---|
| A. Đăng nhập thường | Quay về site, đã đăng nhập | Quay về `https://dating-app.duy18namdinh.workers.dev/` (không về `localhost`, không trang lỗi), thanh trên hiện `Thiệp của tôi` và `Đăng xuất`, 0 lỗi Console. Đăng xuất sạch về `Đăng nhập` / `Đăng ký`. | ✅ | — |
| B.5 Không hỏi rời trang, giữ chữ đã sửa | Không hiện hộp thoại "Rời khỏi trang?", quay lại trình soạn giữ nguyên dòng `QA thử…` | **Khác kịch bản cũ do tính năng Phiên khách (`T-89`) đã bật trên production:** bấm **Xuất bản** hiện hộp **Còn chữ mẫu chưa sửa** (1 mục: `Mặt sau thiệp: — Tên của bạn`); bấm **Vẫn xuất bản** xuất bản thẳng bằng phiên khách mà không chuyển sang Google trước và không hỏi "Rời khỏi trang?". Dòng `QA thử ngày 17/12/2026` được giữ nguyên và hiển thị rõ trên ảnh thu nhỏ trong `Thiệp của tôi`. Trong hộp thoại sau xuất bản có khung **Lưu thiệp vào tài khoản để không bị mất** kèm nút **Liên kết với Google**. | ⚠️ (Khác luồng do `T-89`) | ![Hộp thoại xuất bản phiên khách](screens/b5-guest-publish-dialog.png) ![Thiệp giữ dòng QA thử](screens/b5-guest-dashboard.png) |
| B.6 Hiện link + QR xem trước | Hiện đường link thiệp và ảnh mã QR xem trước kèm dòng "Quét thử bằng camera điện thoại" | Hiện hộp thoại `Lá thư đã sẵn sàng` với link `https://dating-app.duy18namdinh.workers.dev/l/ldlksjdkp065`, ảnh mã QR xem trước rõ nét (có biểu tượng ngôi sao giữa) kèm dòng `Quét thử bằng camera điện thoại`, và các nút tải QR/PDF/ảnh 10×15. | ✅ | ![Link và mã QR xem trước](screens/b5-guest-publish-dialog.png) |
| B.7 Thiệp có câu hỏi và ô nhắn lại | Mở phong bì và cuộn xuống có câu hỏi "Nhận hết lời chúc và niềm vui này nha?" và ô nhắn lại lời cảm ơn | Mở phong bì bằng tương tác nơ thành công; hiển thị đúng câu hỏi `Nhận hết lời chúc và niềm vui này nha?` (cùng ô lời nhắn kèm theo và 2 nút chọn) và mục `Nhắn lại vài dòng cảm ơn hoặc ước điều gì đó ✨` có ô nhập `Tên của bạn` + `Lời hồi âm`. Không bấm gửi, 0 lỗi Console. | ✅ | — |
| C. Xóa thiệp thử | Xóa thiệp thử, link không mở được nữa | Xóa thành công thiệp `f23215b1-3c72-493c-8c7e-366f3624da2d` qua nút `Xóa thiệp`, `/thiep-cua-toi` về `Bạn chưa có thiệp nào`. Tải lại `/l/ldlksjdkp065` (bỏ cache) hiện `Không tìm thấy lá thư` (ghi chú nhỏ: HTTP status là `200` thay vì `404`). Phiên khách không có nút `Đăng xuất` ở thanh trên (chỉ hiện `Lưu tài khoản`). | ✅ | — |
| D. Khổ điện thoại | Đăng nhập Google ở khổ `390px` không bị che nút, không tràn chữ | Màn hình `/dang-nhap` (`390×844`) 1 cột gọn, không tràn ngang, không che nút. Sau khi đăng nhập Google quay về `https://dating-app.duy18namdinh.workers.dev/`, thanh trên hiện `Thư Nhỏ` và `Thiệp của tôi` (nút `Đăng xuất` được đặt trong `/thiep-cua-toi` → mục `Tài khoản` để gọn thanh trên). Đã bấm `Đăng xuất` sạch về `Đăng nhập` / `Đăng ký`, 0 lỗi Console. | ✅ | ![Trang chủ mobile sau đăng nhập](screens/d-mobile-logged-in.png) |

## Lỗi tìm thấy

Không có lỗi chặn luồng đăng nhập Google. Ghi nhận 2 điểm khác/nhỏ để nhóm cân nhắc:

1. **Bước B.5 khác kịch bản kiểm thử gốc (do tính năng Phiên khách `T-89` đã bật):**
   - *Các bước tái hiện:* Chưa đăng nhập → mở `/editor?template=holiday` → sửa chữ `QA thử ngày 17/12/2026` → bấm **Xuất bản** → bấm **Vẫn xuất bản**.
   - *Kết quả mong đợi theo kịch bản gốc:* Hiện hộp thoại yêu cầu đăng nhập Google trước khi xuất bản rồi quay lại trình soạn.
   - *Kết quả thực tế:* Hệ thống tạo phiên khách và xuất bản ngay lập tức, sau đó gợi ý **Liên kết với Google** ở cuối hộp thoại `Lá thư đã sẵn sàng`. Đây là hành vi đúng với `T-89` nhưng cần cập nhật kịch bản QA nếu muốn kiểm thử thêm luồng **Liên kết với Google** (gồm trường hợp tài khoản Google đã tồn tại).
   - *Ảnh:* [b5-guest-publish-dialog.png](screens/b5-guest-publish-dialog.png), [b5-guest-dashboard.png](screens/b5-guest-dashboard.png)
2. **Trang thiệp đã xóa trả mã HTTP `200` (nhẹ — ✅ Đã khắc phục ở PR #7 `7cf5c6f`):**
   - *Các bước tái hiện:* Sau khi xóa thiệp thử ở Bước C, mở lại `/l/ldlksjdkp065`.
   - *Kết quả mong đợi:* Không mở được thiệp (nên trả kèm HTTP `404` để trình duyệt/bot nhận biết đúng).
   - *Kết quả thực tế:* Đã chuyển sang `notFound()` trước khi stream (`src/app/l/[slug]/page.tsx` + `not-found.tsx`), xác minh live trên production trả HTTP `404`.

## Ghi chú khác

- **Tên app trên màn hình Google:** Hiển thị `Tiếp tục tới rrrpwzfmtzvpvgwkigtj.supabase.co` (hiện domain dự án Supabase thay vì tên thương hiệu `Thư Nhỏ` hoặc custom domain). Không có lỗi `redirect_uri_mismatch` hay `invalid_client`.
- **Cảnh báo "unverified app":** Không thấy trên màn hình chọn tài khoản và không chặn quá trình đăng nhập ở cả Bước A lẫn Bước D.
- **Khác biệt giao diện khổ điện thoại (`390×844`) so với máy tính:**
  - Trang `/dang-nhap` ẩn cột giới thiệu bên trái, thay bằng hình phong bì phía trên tiêu đề; không có nút bị che hay chữ tràn ngang.
  - Trang chủ sau khi đăng nhập chỉ hiện nút `Thiệp của tôi` ở thanh trên; nút `Đăng xuất` nằm trong `/thiep-cua-toi` → mục `Tài khoản`.
  - Chi tiết thẩm mỹ nhỏ: các họa tiết trái tim/ngôi sao nền mờ ở đầu trang chủ mobile có chạm nhẹ phía sau chữ `thiết` và `mã` trong đoạn mô tả phụ (vẫn đọc rõ, xem [d-mobile-logged-in.png](screens/d-mobile-logged-in.png)).
- **Lỗi Console:** `0` lỗi ứng dụng trên toàn bộ các bước A, B, C, D (chỉ có thông báo tải trước font `.woff2`, gợi ý thiếu `id`/`name` ở ô đánh giá trang chủ, và 4 request bị extension chặn `net::ERR_BLOCKED_BY_CLIENT` trên trang `accounts.google.com`).

## Dọn dẹp

- Thiệp thử đã xóa: **có** (đã xóa `f23215b1-3c72-493c-8c7e-366f3624da2d`, `/l/ldlksjdkp065` báo `Không tìm thấy lá thư`, `/thiep-cua-toi` của tài khoản Google thử báo `Bạn chưa có thiệp nào`).
- Đã đăng xuất: **có** (đã bấm `Đăng xuất` trong `/thiep-cua-toi` ở cuối Bước D và xác nhận thanh trên quay về `Đăng nhập` / `Đăng ký`).

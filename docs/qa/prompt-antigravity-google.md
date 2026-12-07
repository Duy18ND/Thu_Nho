# Nhiệm vụ: kiểm tra đăng nhập Google trên bản production của Thư Nhỏ

Bạn là agent kiểm thử, dùng trình duyệt (Chrome). Hãy kiểm tra luồng đăng nhập Google và luồng xuất bản thiệp trên trang thật, rồi ghi báo cáo Markdown vào đúng đường dẫn ở cuối file này.

- Trang thật: https://dating-app.duy18namdinh.workers.dev
- Cấu hình đã kiểm tra trước: Supabase đã bật Google. Google mở trang "Sign in with Google" mà không báo lỗi `redirect_uri_mismatch` hay `invalid_client`. Bạn cần xác nhận phần còn lại: đăng nhập trọn vòng và quay về đúng trang.

## Quy tắc bắt buộc

Đây là trang thật, có dữ liệu thật.

1. **Không tự gõ email hay mật khẩu Google.** Khi tới màn hình chọn tài khoản hoặc nhập mật khẩu, dừng lại và nhờ người dùng tự đăng nhập, rồi làm tiếp.
2. **Không bấm "Xóa vĩnh viễn"** (nút xóa tài khoản trong trang tài khoản).
3. Không gửi đánh giá hay số sao ở trang chủ. Không thay đổi gì trong Google Cloud Console hay Supabase. Nếu thấy cần sửa cấu hình, chỉ ghi vào báo cáo.
4. Chỉ xuất bản **tối đa 1 thiệp thử**. Cuối bài phải xóa thiệp đó (bước C).
5. Báo cáo không được chứa mật khẩu, token, cookie, mã trong URL (`code=`, `access_token=`) hay email đầy đủ. Ghi email dạng `d***@gmail.com`.
6. Mỗi lỗi, hoặc kết quả khác với "Kết quả đúng", cần một ảnh chụp màn hình. Lưu ảnh vào `docs/qa/screens/` và nhúng vào báo cáo bằng đường dẫn tương đối.

## Các bước kiểm tra

Mở trong Chrome thường, **không** mở trong Threads, Zalo hay Messenger. Bắt đầu ở trạng thái **chưa đăng nhập**. Nếu đang đăng nhập sẵn, bấm **Đăng xuất** trước.

### A. Đăng nhập thường (máy tính, cửa sổ rộng khoảng 1366px)
1. Mở `/dang-nhap` và bấm **Tiếp tục với Google**.
2. Chọn tài khoản. Bước này người dùng tự làm.
3. **Kết quả đúng:** quay về trang của Thư Nhỏ (không phải `localhost`, không phải trang lỗi) và đã đăng nhập: có mục **Thiệp của tôi** hoặc nút **Đăng xuất**.
4. Ghi lại URL cuối cùng (bỏ phần query), tên app Google hiển thị ("to continue to …"), và mọi thông báo lỗi nếu có.
5. Bấm **Đăng xuất**.

### B. Đăng nhập lúc xuất bản (đang ở trạng thái chưa đăng nhập)
1. Mở `/editor?template=holiday`.
2. Sửa một dòng chữ trên thiệp thành `QA thử ngày <hôm nay>`.
3. Bấm **Xuất bản**. Nếu hiện hộp **Còn chữ mẫu chưa sửa**, ghi lại danh sách trong hộp rồi bấm **Vẫn xuất bản**.
4. Chọn **Tiếp tục với Google** và đăng nhập (người dùng tự làm).
5. **Kết quả đúng:**
   - Trước khi sang Google, trình duyệt **không** hỏi "Rời khỏi trang?".
   - Sau khi đăng nhập, quay lại trình soạn và dòng `QA thử…` vẫn còn.
6. Xuất bản thiệp. **Kết quả đúng:** hiện đường link thiệp và **ảnh mã QR xem trước** kèm dòng "Quét thử bằng camera điện thoại".
7. Mở link thiệp trong tab mới. Mở phong bì và cuộn xuống. **Kết quả đúng:** có câu hỏi "Nhận hết lời chúc và niềm vui này nha?" và ô nhắn lại lời cảm ơn. **Không bấm gửi.**

### C. Dọn dẹp
1. Vào **Thiệp của tôi**, mở thiệp thử vừa tạo và bấm **Xóa thiệp**, rồi xác nhận.
2. Mở lại link thiệp ở bước B.7. **Kết quả đúng:** thiệp không còn mở được.
3. Bấm **Đăng xuất**.

### D. Điện thoại (khung khoảng 390px, hoặc giả lập thiết bị trong DevTools)
1. Lặp lại bước A ở khổ điện thoại.
2. Ghi lại các nút bị che, chữ bị tràn, hoặc các bước khác với khổ máy tính.

## Báo cáo

Ghi vào: `d:\BAITAP\Project_Team\Thư tình\Dating\docs\qa\bao-cao-google.md`

Dùng đúng mẫu sau, chỉ ghi điều bạn đã thấy, không suy đoán:

```markdown
# Báo cáo kiểm tra đăng nhập Google: <ngày giờ>

- Trình duyệt: <tên + phiên bản>
- Tài khoản thử: <email đã che>

## Kết quả

| Bước | Kết quả đúng | Thực tế | Đạt? | Ảnh |
|---|---|---|---|---|
| A. Đăng nhập thường | Quay về site, đã đăng nhập | ... | ✅ / ❌ | ... |
| B.5 Không hỏi rời trang, giữ chữ đã sửa | ... | ... | ... | ... |
| B.6 Hiện link + QR xem trước | ... | ... | ... | ... |
| B.7 Thiệp có câu hỏi và ô nhắn lại | ... | ... | ... | ... |
| C. Xóa thiệp thử | Link không mở được nữa | ... | ... | ... |
| D. Khổ điện thoại | ... | ... | ... | ... |

## Lỗi tìm thấy
<Mỗi lỗi gồm: các bước tái hiện, kết quả mong đợi, kết quả thực tế, thông báo lỗi nguyên văn, ảnh.
Không có lỗi thì ghi "Không có".>

## Ghi chú khác
<Tên app hiện trên màn hình Google, cảnh báo "unverified app" nếu có, lỗi trong Console nếu có (bỏ token).>

## Dọn dẹp
- Thiệp thử đã xóa: có / không (nếu không, ghi lý do)
- Đã đăng xuất: có / không
```

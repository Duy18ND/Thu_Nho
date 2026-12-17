# PROGRESS — Thư Nhỏ (`phygital-letter-studio`)

- **Mode:** `MODE: WEB` (`solodev-cto-lead`)
- **Updated:** 2026-12-17 | **Base Commit:** `07f56d1` (`docs: record guest sessions (T-89)`)
- **Phase:** Pre-launch QA & Polish (40/54 backlog tasks Done · 5 Waiting real-device QA · 7 Todo · 2 Dropped)

## Last Completed
- **Fix HTTP 404 cho `/l/[slug]` không tồn tại / đã xóa:** Bỏ `<Suspense>` bọc ngoài `LetterPage` và gọi `notFound()` trước khi stream trong `src/app/l/[slug]/page.tsx`, tách giao diện 404 đa ngôn ngữ (5 thứ tiếng theo `Accept-Language`) sang `src/app/l/[slug]/not-found.tsx`, đồng bộ metadata `noindex` + tiêu đề đúng cho 404/410, và bổ sung 4 unit test trong `src/app/l/[slug]/page.test.ts`. Đã xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**45/45 file, 420/420 test pass**), `npm run build` (OK, 38/38 trang tĩnh).
- **QA đăng nhập Google production (A–D):** Đã kiểm thử trọn vòng desktop (`1366px`) + mobile (`390px`), dọn sạch thiệp thử & đăng xuất, xuất báo cáo tại [docs/qa/bao-cao-google.md](docs/qa/bao-cao-google.md) + 3 ảnh sạch PII trong `docs/qa/screens/`.
- Dọn dòng trùng `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED` trong `.env.local` và đồng bộ ghi chú migration `0001 -> 0006` trong `.env.example`.

## Next Task (Start Here)
1. **Push & deploy (khi duyệt):** Đẩy 2 commit cục bộ mới lên remote và deploy Cloudflare Workers (`npm run cf:deploy`) để bản sửa HTTP 404 có hiệu lực trên production.
2. **Gate kiểm thử máy thật & in ấn:** Hoàn tất 6 Gate (`T-49`, `T-23A`, `T-56`, `T-61`, `T-73`, `T-23B`) theo [docs/qa/checklist-in-va-may-that.md](docs/qa/checklist-in-va-may-that.md) trước bước ra mắt (`T-25`).

## Key Active Files
- [src/app/l/[slug]/page.tsx](src/app/l/[slug]/page.tsx) · [src/app/l/[slug]/not-found.tsx](src/app/l/[slug]/not-found.tsx) · [src/app/l/[slug]/page.test.ts](src/app/l/[slug]/page.test.ts)
- [docs/qa/bao-cao-google.md](docs/qa/bao-cao-google.md) · [docs/qa/checklist-in-va-may-that.md](docs/qa/checklist-in-va-may-that.md)
- [.env.example](.env.example) · [wrangler.jsonc](wrangler.jsonc) · `supabase/migrations/0001_init.sql` → `0006_guest_sessions.sql`

## Blockers / Notes
- `public/audio/` (8 file `.wav`) chờ xác nhận bản quyền & nén MP3 (`C-04`).
- Màn hình Google hiện `rrrpwzfmtzvpvgwkigtj.supabase.co` — cần Custom Domain trên Supabase Auth nếu muốn đổi sang tên app.
- Khi chạy `npm run cf:deploy` trên Windows, đường dẫn có dấu tiếng Việt có thể gây `ENOENT` — build từ đường dẫn không dấu/WSL/Linux.

# PROGRESS — Thư Nhỏ (`phygital-letter-studio`)

- **Mode:** `MODE: WEB` (`solodev-cto-lead`)
- **Updated:** 2026-12-17 15:50 | **Branch/Commit:** `chore/pre-launch-polish` (ready for PR #9 → `main`)
- **Last Agent:** `Gemini Antigravity (Gemini 4 Neon High)` | **Next Agent:** `Project Owner (25-min physical print & real-phone gate)`
- **Phase:** Pre-launch QA & Polish (40/54 backlog tasks Done · 5 Waiting real-device QA · 7 Todo · 2 Dropped)

## Last Completed
- **Live Chrome QA Production & Pre-launch Polish (`chore/pre-launch-polish`):**
  - Chạy trọn bộ 3 kịch bản QA trực tiếp trên `https://dating-app.duy18namdinh.workers.dev` (báo cáo tại [docs/qa/bao-cao-prelaunch.md](docs/qa/bao-cao-prelaunch.md)): **6/6** mẫu `/xem-thu/*` desktop & mobile đạt (`T-49`), bảng sửa `Trang web` mobile mở toàn màn hình đạt (`T-59`), sửa trên xem trước + `Bấm thử` + Undo đạt (`T-61`), xuất bản phiên khách `T-89` + `?to=Lan` + xé phong bì `T-65` + link hồi âm `T-86` + 5 ngôn ngữ `T-88` + nút ảnh 10×15 `T-87` + `prefers-reduced-motion` `T-73` đều đạt, dọn sạch thiệp thử xác minh HTTP `404`.
  - Khắc phục 4 vấn đề phát hiện khi QA live: tắt `prefetch={false}` trên `<Link>` thẻ thiệp ở `/thiep-cua-toi` + đồng bộ state xóa khi gặp `404`/`5xx` tránh Cloudflare Error 1102 (`MyLetters.tsx`, `LetterDetail.tsx`, `api.ts`), bổ sung ô `Tên người gửi` ngay trong `Trang web → Lời kết` (`SectionFields.tsx`), tắt nút né chuột `dodgeNo` khi ở chế độ Sửa (`blocks.tsx`, `ScrollStory.tsx`), cập nhật mô tả trang chủ khớp `T-89` (`page.tsx`), thêm `id`/`name` form đánh giá (`CommunitySection.tsx`), tinh chỉnh `FloatingHearts.tsx`, tắt `X-Powered-By` (`next.config.ts`), và đồng bộ `.env.example`.
  - Chốt `C-04` (giữ nguyên 8 bài nhạc tích hợp sẵn 16kHz mono PCM, 2.57 MB) trong [docs/qa/checklist-in-va-may-that.md](docs/qa/checklist-in-va-may-that.md) & `docs/Base_Task_Backlog_Phygital_Letter.xlsx`; soạn bộ ra mắt Threads + checklist vật lý rút gọn tại [docs/launch/threads-launch-kit.md](docs/launch/threads-launch-kit.md).
  - Xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**45/45 file, 420/420 test pass**), `npm run build` (OK, 38/38 trang tĩnh), 6/6 security header live, `Daily cleanup` chạy xanh (`49943429660`).
- **Merge PR #8 (`fix/sonar-reliability` → `main`) & xác minh deploy production:** Đã merge [PR #8](https://github.com/Duy18ND/Thu_Nho/pull/8) (`5f4d624`, `--merge`, giữ nguyên nhánh `fix/sonar-reliability`) và đồng bộ `main` local (`fast-forward` lên `5f4d624`). Trên `main@5f4d624`, `Lint, Typecheck, Test & Build` (52s), `SonarCloud Code Analysis` và `Workers Builds: dating-app` đều **SUCCESS**. Xác minh live trên `https://dating-app.duy18namdinh.workers.dev`: `/` trả **HTTP `200`**, `/l/khongtontai1` trả **HTTP `404`**.
- **Dọn 6 issue SonarCloud trên nhánh `fix/sonar-reliability`:** Thêm compare fn `.localeCompare(b, "en")` cho `.sort()` tại `src/components/letter/hooks.ts:32` (`S2871`), gắn `void` cho 3 Promise cố ý không await tại `hooks.ts:40` và `src/components/editor/EditorShell.tsx:200,241` (`S9383`), giữ `tabIndex={0}` kèm `// NOSONAR(typescript:S6845)` để bảo toàn focus bàn phím tại `src/components/viewer/FilmStrip.tsx:22`, và đổi `parseInt` → `Number.parseInt` tại `src/lib/render/qr.ts:21` (`S7773`). Đã xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**45/45 file, 420/420 test pass**), `npm run build` (OK, 38/38 trang tĩnh).
- **Merge PR #7 & xác minh deploy production:** Đã merge [PR #7](https://github.com/Duy18ND/Thu_Nho/pull/7) (`7cf5c6f`, `--merge`, giữ nguyên nhánh `feat/guest-sessions`). `Lint, Typecheck, Test & Build` và `Workers Builds: dating-app` (Version `39f316b2-96d7-41a0-b14e-83f0404b10c7`) đều **SUCCESS**. Xác minh live trên `https://dating-app.duy18namdinh.workers.dev`: `/` trả **HTTP `200`**, `/l/khongtontai1` trả **HTTP `404`**.
- **Fix HTTP 404 cho `/l/[slug]` không tồn tại / đã xóa:** Bỏ `<Suspense>` bọc ngoài `LetterPage` và gọi `notFound()` trước khi stream trong `src/app/l/[slug]/page.tsx`, tách giao diện 404 đa ngôn ngữ (5 thứ tiếng theo `Accept-Language`) sang `src/app/l/[slug]/not-found.tsx`, đồng bộ metadata `noindex` + tiêu đề đúng cho 404/410, và bổ sung 4 unit test trong `src/app/l/[slug]/page.test.ts`. Đã xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**45/45 file, 420/420 test pass**), `npm run build` (OK, 38/38 trang tĩnh).
- **QA đăng nhập Google production (A–D):** Đã kiểm thử trọn vòng desktop (`1366px`) + mobile (`390px`), dọn sạch thiệp thử & đăng xuất, xuất báo cáo tại [docs/qa/bao-cao-google.md](docs/qa/bao-cao-google.md) + 3 ảnh sạch PII trong `docs/qa/screens/`.
- Dọn dòng trùng `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED` trong `.env.local` và đồng bộ ghi chú migration `0001 -> 0006` trong `.env.example`.

## Next Task (Start Here)
1. **Chốt ~20 phút kiểm thử vật lý & ra mắt (`T-25` — chỉ còn các bước trên máy in & điện thoại thật):** Làm theo danh sách rút gọn tại [docs/launch/threads-launch-kit.md](docs/launch/threads-launch-kit.md) (in 1 tờ A4 180–200 gsm + quét QR 2 máy + Telex/VNI + Zalo/Messenger + chụp ảnh `docs/qa/screens/in-thu.jpg` → đăng bài Threads). Toàn bộ code, test, QA trình duyệt, CI/CD, bảo mật và tài liệu ra mắt đã hoàn tất 100%.

## Key Active Files
- [src/app/l/[slug]/page.tsx](src/app/l/[slug]/page.tsx) · [src/app/l/[slug]/not-found.tsx](src/app/l/[slug]/not-found.tsx) · [src/app/l/[slug]/page.test.ts](src/app/l/[slug]/page.test.ts)
- [docs/qa/bao-cao-prelaunch.md](docs/qa/bao-cao-prelaunch.md) · [docs/qa/bao-cao-google.md](docs/qa/bao-cao-google.md) · [docs/qa/checklist-in-va-may-that.md](docs/qa/checklist-in-va-may-that.md) · [docs/launch/threads-launch-kit.md](docs/launch/threads-launch-kit.md)
- [.env.example](.env.example) · [wrangler.jsonc](wrangler.jsonc) · `supabase/migrations/0001_init.sql` → `0006_guest_sessions.sql`

## Blockers / Notes
- `C-04` đã chốt (17/12/2026): giữ nguyên 8 bài `.wav` tích hợp sẵn (`16kHz mono PCM`, tổng `2.57 MB`); nén `.mp3` là tùy chọn tối ưu sau ra mắt.
- Màn hình Google hiện `rrrpwzfmtzvpvgwkigtj.supabase.co` — cần Custom Domain trên Supabase Auth nếu muốn đổi sang tên app.
- Khi chạy `npm run cf:deploy` trên Windows, đường dẫn có dấu tiếng Việt có thể gây `ENOENT` — deploy tự động qua Cloudflare Workers Builds (GitHub push) hoạt động chuẩn.

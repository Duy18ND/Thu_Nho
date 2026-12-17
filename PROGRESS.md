# PROGRESS — Thư Nhỏ (`phygital-letter-studio`)

- **Mode:** `MODE: WEB` (`solodev-cto-lead`)
- **Updated:** 2026-12-17 19:42 | **Branch/Commit:** `feat/google-flow-art-pack` (PR #10 → `main@ed62c6e`)
- **Last Agent:** `Gemini Antigravity (Gemini 4 Neon High)` | **Next Agent:** `Gemini Antigravity (Gemini 4 Neon High)`
- **Phase:** Pre-launch QA & Polish (40/54 backlog tasks Done · 5 Waiting real-device QA · 7 Todo · 2 Dropped)

## Last Completed
- **Bộ tài nguyên nghệ thuật Nano Banana & Trợ lý Google Flow (`feat/google-flow-art-pack` — Hướng 3, 0đ API):**
  - Tạo mới **12 sticker màu nước nền trong suốt** (`public/stickers/art/*.webp`, 400×400 RGBA, `12–30 KB`/tệp, 3 mẫu × 4 dịp) và thêm tab **Minh họa** vào trình soạn ([stickers.ts](src/lib/stickers.ts), [StickerPanel.tsx](src/components/editor/StickerPanel.tsx), [layers.ts](src/lib/editor/layers.ts)).
  - Tạo mới **4 ảnh bìa mẫu 4:3 đồng bộ gu** (`public/samples/{confession,wedding,dinner,holiday}-cover.webp`, 960×720, `72–78 KB`/tệp), gắn vào `readyWebSections` và `/xem-thu/[mau]` ([web-defaults.ts](src/lib/web-defaults.ts)); cho phép `/samples/*.webp` qua `webImageSchema` nhưng loại khỏi `collectWebImageUrls` để không tốn hạn mức upload của người dùng ([validation.ts](src/lib/validation.ts)) và thêm cache immutable ([next.config.ts](next.config.ts)).
  - Xây dựng **Trợ lý Prompt Google Flow** ([google-flow.ts](src/lib/google-flow.ts), [GoogleFlowPromptHelper.tsx](src/components/editor/GoogleFlowPromptHelper.tsx)) gắn gọn trong [ImagePanel.tsx](src/components/editor/ImagePanel.tsx) và [WebImageField.tsx](src/components/editor/web/WebImageField.tsx): 12 gợi ý nhanh theo dịp, 4 phong cách, ô ý tưởng riêng, copy 1 chạm & mở nhanh `https://flow.google`.
  - Xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**46/46 file, 423/423 test pass**, thêm test bộ sticker + ảnh bìa + Google Flow), `npm run build` (OK, 38/38 trang tĩnh).
- **Merge PR #9 (`ed62c6e`) & Live Chrome QA Production:** Đã merge PR #9 và xác minh production (`Workers Builds`, `CI`, `SonarCloud` đều **SUCCESS**; `/` trả `200` không còn `X-Powered-By`, `/l/khongtontai1` trả `404`). Báo cáo QA tại [docs/qa/bao-cao-prelaunch.md](docs/qa/bao-cao-prelaunch.md), bộ ra mắt Threads tại [docs/launch/threads-launch-kit.md](docs/launch/threads-launch-kit.md).
- **Merge PR #8 (`fix/sonar-reliability` → `main`) & xác minh deploy production:** Đã merge [PR #8](https://github.com/Duy18ND/Thu_Nho/pull/8) (`5f4d624`, `--merge`, giữ nguyên nhánh `fix/sonar-reliability`) và đồng bộ `main` local (`fast-forward` lên `5f4d624`). Trên `main@5f4d624`, `Lint, Typecheck, Test & Build` (52s), `SonarCloud Code Analysis` và `Workers Builds: dating-app` đều **SUCCESS**. Xác minh live trên `https://dating-app.duy18namdinh.workers.dev`: `/` trả **HTTP `200`**, `/l/khongtontai1` trả **HTTP `404`**.
- **Dọn 6 issue SonarCloud trên nhánh `fix/sonar-reliability`:** Thêm compare fn `.localeCompare(b, "en")` cho `.sort()` tại `src/components/letter/hooks.ts:32` (`S2871`), gắn `void` cho 3 Promise cố ý không await tại `hooks.ts:40` và `src/components/editor/EditorShell.tsx:200,241` (`S9383`), giữ `tabIndex={0}` kèm `// NOSONAR(typescript:S6845)` để bảo toàn focus bàn phím tại `src/components/viewer/FilmStrip.tsx:22`, và đổi `parseInt` → `Number.parseInt` tại `src/lib/render/qr.ts:21` (`S7773`). Đã xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**45/45 file, 420/420 test pass**), `npm run build` (OK, 38/38 trang tĩnh).
- **Merge PR #7 & xác minh deploy production:** Đã merge [PR #7](https://github.com/Duy18ND/Thu_Nho/pull/7) (`7cf5c6f`, `--merge`, giữ nguyên nhánh `feat/guest-sessions`). `Lint, Typecheck, Test & Build` và `Workers Builds: dating-app` (Version `39f316b2-96d7-41a0-b14e-83f0404b10c7`) đều **SUCCESS**. Xác minh live trên `https://dating-app.duy18namdinh.workers.dev`: `/` trả **HTTP `200`**, `/l/khongtontai1` trả **HTTP `404`**.
- **Fix HTTP 404 cho `/l/[slug]` không tồn tại / đã xóa:** Bỏ `<Suspense>` bọc ngoài `LetterPage` và gọi `notFound()` trước khi stream trong `src/app/l/[slug]/page.tsx`, tách giao diện 404 đa ngôn ngữ (5 thứ tiếng theo `Accept-Language`) sang `src/app/l/[slug]/not-found.tsx`, đồng bộ metadata `noindex` + tiêu đề đúng cho 404/410, và bổ sung 4 unit test trong `src/app/l/[slug]/page.test.ts`. Đã xác minh: `npm run lint` (0 lỗi), `npm run typecheck` (OK), `npm test` (**45/45 file, 420/420 test pass**), `npm run build` (OK, 38/38 trang tĩnh).
- **QA đăng nhập Google production (A–D):** Đã kiểm thử trọn vòng desktop (`1366px`) + mobile (`390px`), dọn sạch thiệp thử & đăng xuất, xuất báo cáo tại [docs/qa/bao-cao-google.md](docs/qa/bao-cao-google.md) + 3 ảnh sạch PII trong `docs/qa/screens/`.
- Dọn dòng trùng `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED` trong `.env.local` và đồng bộ ghi chú migration `0001 -> 0006` trong `.env.example`.

## Next Task (Start Here)
1. **Merge PR #10 (`feat/google-flow-art-pack` → `main`):** Sau khi CI, SonarCloud & Workers Builds xanh và nhận `duyệt merge`, merge lên production và xác minh live `/xem-thu/confession` + tab `Minh họa` trong `/editor`.
2. **Chốt ~20 phút kiểm thử vật lý & ra mắt (`T-25`):** Theo [docs/launch/threads-launch-kit.md](docs/launch/threads-launch-kit.md) (in 1 tờ A4 180–200 gsm + quét QR 2 máy + Telex/VNI + chụp ảnh `docs/qa/screens/in-thu.jpg` → đăng bài Threads).

## Key Active Files
- [src/app/l/[slug]/page.tsx](src/app/l/[slug]/page.tsx) · [src/app/l/[slug]/not-found.tsx](src/app/l/[slug]/not-found.tsx) · [src/app/l/[slug]/page.test.ts](src/app/l/[slug]/page.test.ts)
- [docs/qa/bao-cao-prelaunch.md](docs/qa/bao-cao-prelaunch.md) · [docs/qa/bao-cao-google.md](docs/qa/bao-cao-google.md) · [docs/qa/checklist-in-va-may-that.md](docs/qa/checklist-in-va-may-that.md) · [docs/launch/threads-launch-kit.md](docs/launch/threads-launch-kit.md)
- [.env.example](.env.example) · [wrangler.jsonc](wrangler.jsonc) · `supabase/migrations/0001_init.sql` → `0006_guest_sessions.sql`

## Blockers / Notes
- `C-04` đã chốt (17/12/2026): giữ nguyên 8 bài `.wav` tích hợp sẵn (`16kHz mono PCM`, tổng `2.57 MB`); nén `.mp3` là tùy chọn tối ưu sau ra mắt.
- Màn hình Google hiện `rrrpwzfmtzvpvgwkigtj.supabase.co` — cần Custom Domain trên Supabase Auth nếu muốn đổi sang tên app.
- Khi chạy `npm run cf:deploy` trên Windows, đường dẫn có dấu tiếng Việt có thể gây `ENOENT` — deploy tự động qua Cloudflare Workers Builds (GitHub push) hoạt động chuẩn.

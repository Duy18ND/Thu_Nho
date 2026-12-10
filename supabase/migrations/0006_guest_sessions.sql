-- 0006: phiên khách ẩn danh (Supabase Anonymous Sign-Ins). Chạy sau 0005.
-- Trên Supabase → Authentication → Sign In / Providers, bật cả hai:
--   * Allow anonymous sign-ins: khách soạn, tải ảnh và xuất bản không cần đăng nhập trước.
--   * Allow manual linking: khách lưu phiên thành tài khoản (tên đăng nhập/email hoặc Google).
-- Chưa chạy file này thì code vẫn chạy: thống kê đếm cả khách, cron bỏ qua bước dọn khách.

-- Số tài khoản thật cho dải thống kê trang chủ, không đếm phiên khách.
CREATE OR REPLACE FUNCTION count_registered_users()
RETURNS BIGINT LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT count(*) FROM auth.users WHERE is_anonymous IS NOT TRUE;
$$;

REVOKE EXECUTE ON FUNCTION count_registered_users() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION count_registered_users() TO service_role;

-- Xóa phiên khách bỏ dở: tạo trước p_before, không còn thư nào và không tải ảnh từ p_before.
-- Xóa người dùng thì thư của họ bị xóa theo (ON DELETE CASCADE), nên không bao giờ xóa
-- khách còn thư: thư hết hạn bị cron xóa trước, lần chạy sau mới dọn tới khách.
CREATE OR REPLACE FUNCTION purge_stale_guests(p_before TIMESTAMPTZ, p_limit INT)
RETURNS INT LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  removed INT;
BEGIN
  DELETE FROM auth.users
   WHERE id IN (
     SELECT u.id FROM auth.users u
      WHERE u.is_anonymous IS TRUE
        AND u.created_at < p_before
        AND NOT EXISTS (SELECT 1 FROM public.letters l WHERE l.owner_id = u.id)
        AND NOT EXISTS (
          SELECT 1 FROM public.uploads up WHERE up.owner_id = u.id AND up.created_at >= p_before
        )
      ORDER BY u.created_at
      LIMIT p_limit
   );
  GET DIAGNOSTICS removed = ROW_COUNT;
  RETURN removed;
END $$;

REVOKE EXECUTE ON FUNCTION purge_stale_guests(TIMESTAMPTZ, INT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION purge_stale_guests(TIMESTAMPTZ, INT) TO service_role;

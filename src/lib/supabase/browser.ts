"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { supabasePublicConfig } from "./config";

let client: SupabaseClient | undefined;

/** Supabase phía trình duyệt: CHỈ dùng cho đăng nhập. Phiên lưu trong cookie để server đọc được. */
export function authBrowser(): SupabaseClient {
  if (!client) {
    const { url, anonKey } = supabasePublicConfig();
    client = createBrowserClient(url, anonKey);
  }
  return client;
}

/** Tài khoản khách ẩn danh (tạo tự động để soạn/tải ảnh/xuất bản không cần đăng nhập trước). */
export function isAnonymousUser(user: Pick<User, "is_anonymous"> | null | undefined): boolean {
  return Boolean(user?.is_anonymous);
}

export type EnsureSessionResult = { ok: true; isAnonymous: boolean } | { ok: false };

let pendingAnonymous: Promise<EnsureSessionResult> | null = null;

/**
 * Đảm bảo trình duyệt đã có phiên Supabase trước khi tải ảnh/nhạc hoặc xuất bản thiệp.
 * Nếu chưa có phiên nào, tự gọi `signInAnonymously()` để người dùng hoàn tất ngay không bị chặn.
 * Gộp request song song (vd tải nhiều ảnh cùng lúc) để chỉ tạo đúng 1 phiên khách.
 */
export async function ensureSession(): Promise<EnsureSessionResult> {
  try {
    const supabase = authBrowser();
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) {
      return { ok: true, isAnonymous: isAnonymousUser(data.session.user) };
    }
    if (!pendingAnonymous) {
      pendingAnonymous = supabase.auth
        .signInAnonymously()
        .then(({ data: anon, error }) => {
          if (error || !anon.session?.user) return { ok: false } as const;
          return { ok: true, isAnonymous: isAnonymousUser(anon.session.user) } as const;
        })
        .catch(() => ({ ok: false }) as const)
        .finally(() => {
          pendingAnonymous = null;
        });
    }
    return await pendingAnonymous;
  } catch {
    return { ok: false };
  }
}

/** URL quay về sau khi bấm link trong email hoặc đăng nhập Google. */
export const callbackUrl = (next: string) =>
  `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

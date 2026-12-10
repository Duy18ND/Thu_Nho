"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark, BRAND_NAME } from "@/components/BrandMark";
import { SignOutButton } from "@/components/account/SignOutButton";
import { buttonVariants } from "@/components/ui/button";
import { saveAccountPath } from "@/lib/safe-redirect";
import { authBrowser, isAnonymousUser } from "@/lib/supabase/browser";

type NavAuthState = "loading" | "signed_out" | "guest" | "signed_in";

/**
 * Nút tài khoản ở trang chủ. Chỉ để chọn nút cần hiện nên đọc phiên tại trình duyệt;
 * quyền thật do server kiểm tra.
 */
export function HomeNav() {
  const [authState, setAuthState] = useState<NavAuthState>("loading");

  useEffect(() => {
    try {
      const { data } = authBrowser().auth.onAuthStateChange((_event, session) => {
        if (!session) setAuthState("signed_out");
        else setAuthState(isAnonymousUser(session.user) ? "guest" : "signed_in");
      });
      return () => data.subscription.unsubscribe();
    } catch {
      // Chưa cấu hình Supabase: coi như chưa đăng nhập.
      queueMicrotask(() => setAuthState("signed_out"));
    }
  }, []);

  const button = (variant: "default" | "ghost") =>
    buttonVariants({ variant, size: "sm", className: "anim-pop h-9 px-3" });

  return (
    <nav
      aria-label="Tài khoản"
      className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-2 px-4 pt-2"
    >
      <Link href="/" className="group flex items-center gap-2 font-playfair font-semibold text-primary">
        <BrandMark className="wiggle-on-hover size-6 shrink-0" />
        <span className="text-base whitespace-nowrap sm:text-lg">{BRAND_NAME}</span>
      </Link>
      {/* Chưa biết trạng thái thì chưa hiện nút, thanh vẫn giữ nguyên chiều cao. */}
      <div className="flex items-center gap-1 sm:gap-2">
        {authState === "signed_in" && (
          <>
            <Link href="/thiep-cua-toi" className={button("default")}>
              Thiệp của tôi
            </Link>
            {/* Điện thoại không đủ chỗ: đăng xuất nằm trong Thiệp của tôi. */}
            <span className="hidden sm:inline-flex">
              <SignOutButton />
            </span>
          </>
        )}
        {authState === "guest" && (
          <>
            <Link href="/thiep-cua-toi" className={button("ghost")}>
              Thiệp của tôi
            </Link>
            <Link href={saveAccountPath("/thiep-cua-toi")} className={button("default")}>
              Lưu tài khoản
            </Link>
          </>
        )}
        {authState === "signed_out" && (
          <>
            <Link href="/dang-nhap" className={button("ghost")}>
              Đăng nhập
            </Link>
            <Link href="/dang-nhap?che-do=dang-ky" className={button("default")}>
              Đăng ký
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

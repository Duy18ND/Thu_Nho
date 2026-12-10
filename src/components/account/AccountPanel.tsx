"use client";

import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { inputClass } from "@/components/editor/ui";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteAccount } from "@/lib/client/api";
import { formatAccountLabel } from "@/lib/auth-account";
import { DELETE_ACCOUNT_CONFIRM } from "@/lib/my-letters";
import { loginPath, saveAccountPath } from "@/lib/safe-redirect";
import { authBrowser, isAnonymousUser } from "@/lib/supabase/browser";
import { SignOutButton } from "./SignOutButton";

/** Tài khoản đang đăng nhập, đăng xuất và xóa tài khoản (hỏi xác nhận bằng cách gõ chữ). */
export function AccountPanel() {
  const [account, setAccount] = useState<string>();
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    let active = true;
    authBrowser()
      .auth.getUser()
      .then(({ data }) => {
        if (!active) return;
        setIsAnonymous(isAnonymousUser(data.user));
        setAccount(formatAccountLabel(data.user?.email));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function remove() {
    setBusy(true);
    setError(undefined);
    try {
      await deleteAccount(typed);
      await authBrowser().auth.signOut().catch(() => {});
      window.location.replace("/");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa xóa được, hãy thử lại.");
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="tai-khoan" className="space-y-3 rounded-lg border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="tai-khoan" className="font-semibold">
          Tài khoản
        </h2>
        {!isAnonymous && <SignOutButton />}
      </div>
      {isAnonymous ? (
        <div className="space-y-2.5 rounded-lg border border-primary/30 bg-accent p-3 text-sm">
          <p className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <ShieldCheck aria-hidden className="size-4 shrink-0 text-primary" />
            Đang dùng phiên khách (lưu tạm trên trình duyệt này)
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Nếu bạn đổi máy hoặc xóa dữ liệu trình duyệt, bạn sẽ không mở lại được danh sách thiệp
            này để sửa hay xem phản hồi. Hãy lưu vào tài khoản Google hoặc mật khẩu để giữ vĩnh viễn.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={saveAccountPath("/thiep-cua-toi")}
              className={buttonVariants({ size: "sm" })}
            >
              Lưu tài khoản ngay
            </Link>
            <Link
              href={loginPath("/thiep-cua-toi")}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Đăng nhập tài khoản có sẵn
            </Link>
          </div>
        </div>
      ) : (
        account && <p className="text-sm text-muted-foreground">Đang đăng nhập: {account}</p>
      )}
      {!open ? (
        <Button type="button" variant="ghost" size="sm" className="text-destructive" onClick={() => setOpen(true)}>
          {isAnonymous ? "Xóa phiên khách & toàn bộ thiệp" : "Xóa tài khoản"}
        </Button>
      ) : (
        <div className="space-y-2 rounded-md border border-destructive/40 p-3 text-sm">
          <p>
            Xóa tài khoản sẽ xóa <strong>ngay</strong> toàn bộ thiệp và phản hồi; mọi mã QR đã in
            ngừng hoạt động. Ảnh bị xóa khỏi kho trong lần dọn dẹp tới. Không thể hoàn tác.
          </p>
          <label className="block space-y-1">
            <span>
              Gõ <strong>{DELETE_ACCOUNT_CONFIRM}</strong> để xác nhận
            </span>
            <input
              className={inputClass}
              value={typed}
              autoComplete="off"
              onChange={(event) => setTyped(event.target.value)}
            />
          </label>
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="destructive"
              disabled={busy || typed !== DELETE_ACCOUNT_CONFIRM}
              onClick={remove}
            >
              {busy ? "Đang xóa..." : "Xóa vĩnh viễn"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Hủy
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

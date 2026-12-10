"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { replyHref } from "@/lib/recipient";
import type { PublicLetter } from "@/types/letter";

/**
 * Dòng dẫn cuối trang người nhận. Thư thật: mời viết thư hồi âm cho người gửi (cùng dịp, điền sẵn
 * tên). Trang xem thử hoặc thiệp cưới: dẫn về trang tạo thư như cũ.
 */
export function ReplyLink({
  letter,
  preview,
  className,
  style,
}: {
  letter: PublicLetter;
  preview?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const sender = letter.web_config.senderName.trim();
  const href = preview ? null : replyHref(letter.template_type, sender);
  const label = !href
    ? "Làm một lá thư miễn phí"
    : sender
      ? `Viết thư hồi âm cho ${sender}`
      : "Viết thư hồi âm";
  return (
    <Link href={href ?? "/"} className={className} style={style}>
      {label}
    </Link>
  );
}

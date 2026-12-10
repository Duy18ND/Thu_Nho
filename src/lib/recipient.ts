import { LIMITS } from "@/lib/validation";
import type { TemplateType } from "@/types/letter";

/**
 * Tên người nhận lấy từ ?to=Minh-Anh (FR-08). Dữ liệu này do bất kỳ ai gõ vào URL,
 * nên chỉ giữ chữ, số, khoảng trắng và vài dấu câu thường gặp trong tên.
 * Trả về chuỗi rỗng nếu không còn gì hợp lệ.
 */
export function sanitizeRecipient(raw: string | string[] | undefined | null): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return "";
  const cleaned = value
    .slice(0, 500)
    .normalize("NFC")
    .replace(/-/g, " ")
    .replace(/[^\p{L}\p{M}\p{N} .,'&()!]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  return [...cleaned].slice(0, LIMITS.maxNameLength).join("").trim();
}

/** Link riêng cho từng khách. Khoảng trắng đổi thành gạch ngang cho dễ đọc. */
export function recipientLink(url: string, name: string): string {
  const clean = sanitizeRecipient(name);
  return clean ? `${url}?to=${encodeURIComponent(clean.replace(/ /g, "-"))}` : url;
}

/** Khách mời cưới đã trả lời bằng RSVP; gửi lại một thiệp cưới thì không hợp. */
const NO_REPLY_TYPES: ReadonlySet<TemplateType> = new Set(["wedding"]);

/**
 * Link "Viết thư hồi âm" ở cuối trang người nhận: mở trình soạn cùng dịp và điền sẵn người gửi
 * làm người nhận của thư mới (?hoi-am=). null nếu dịp không hợp để hồi âm.
 */
export function replyHref(type: TemplateType, senderName: string): string | null {
  if (NO_REPLY_TYPES.has(type)) return null;
  const query = new URLSearchParams({ template: type });
  const name = sanitizeRecipient(senderName);
  if (name) query.set("hoi-am", name);
  return `/editor?${query}`;
}

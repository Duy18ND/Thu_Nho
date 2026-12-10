"use client";

import { LOCALE_LABELS } from "@/lib/i18n/viewer-locale";
import { useEditorStore } from "@/lib/editor/store";
import { LETTER_LOCALES, type LetterLocale } from "@/types/letter";
import { inputClass } from "../ui";

/**
 * Ngôn ngữ của nút bấm và lời nhắc trên trang người nhận. Nội dung thư không được dịch.
 * Khung xem trước bên cạnh đổi theo ngay.
 */
export function LocalePicker() {
  const value = useEditorStore((s) => s.doc.web_config.locale ?? "auto");
  const setWebConfig = useEditorStore((s) => s.setWebConfig);

  return (
    <section className="space-y-2">
      <label htmlFor="letter-locale" className="text-sm font-semibold">
        Ngôn ngữ trang người nhận
      </label>
      <select
        id="letter-locale"
        className={inputClass}
        value={value}
        onChange={(event) => setWebConfig({ locale: event.target.value as LetterLocale })}
      >
        {LETTER_LOCALES.map((locale) => (
          <option key={locale} value={locale}>
            {LOCALE_LABELS[locale]}
          </option>
        ))}
      </select>
      <p className="text-xs text-muted-foreground">
        Đổi chữ của nút bấm và lời nhắc (mở thư, RSVP, hồi âm...), không dịch nội dung bạn viết.{" "}
        <strong className="text-foreground">Tự động:</strong> thư viết tiếng Việt, Trung, Nhật hoặc
        Hàn thì theo đúng thứ tiếng đó; thứ tiếng khác thì theo ngôn ngữ máy người nhận, máy dùng thứ
        tiếng chưa hỗ trợ thì dùng tiếng Anh.
      </p>
    </section>
  );
}

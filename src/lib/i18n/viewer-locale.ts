import type { LetterLocale, LetterPayload, ViewerLocale } from "@/types/letter";

/** Tên hiển thị trong ô chọn của trình soạn: mỗi thứ tiếng viết bằng chính nó. */
export const LOCALE_LABELS: Record<LetterLocale, string> = {
  auto: "Tự động",
  vi: "Tiếng Việt",
  en: "English",
  zh: "中文（简体）",
  ja: "日本語",
  ko: "한국어",
};

/** Thẻ BCP 47 cho thuộc tính lang: chữ Hán cùng mã nhưng Trung và Nhật vẽ khác nhau. */
export const LANG_TAGS: Record<ViewerLocale, string> = {
  vi: "vi",
  en: "en",
  zh: "zh-CN",
  ja: "ja",
  ko: "ko",
};

export const OG_LOCALES: Record<ViewerLocale, string> = {
  vi: "vi_VN",
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR",
};

const SUPPORTED = new Set<string>(["vi", "en", "zh", "ja", "ko"]);

/**
 * Ngôn ngữ đầu tiên trong Accept-Language mà trang hỗ trợ, theo thứ tự q.
 * "zh-TW" vẫn ra "zh" (bản giản thể); không có thứ tiếng nào hỗ trợ thì null.
 */
export function pickBrowserLocale(acceptLanguage: string | null | undefined): ViewerLocale | null {
  if (!acceptLanguage) return null;
  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return { base: tag.trim().toLowerCase().split("-")[0], weight, index };
    })
    .filter((entry) => entry.base && entry.weight > 0 && !Number.isNaN(entry.weight))
    .sort((a, b) => b.weight - a.weight || a.index - b.index);
  const hit = ranked.find((entry) => SUPPORTED.has(entry.base));
  return hit ? (hit.base as ViewerLocale) : null;
}

/** Chữ cái chỉ tiếng Việt mới có (ă â đ ê ô ơ ư và nguyên âm mang dấu thanh). */
const VIETNAMESE =
  /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/giu;
const LATIN = /\p{Script=Latin}/gu;
const HAN = /\p{Script=Han}/gu;
const KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/gu;
const HANGUL = /\p{Script=Hangul}/gu;

const count = (text: string, pattern: RegExp) => text.match(pattern)?.length ?? 0;

/**
 * Thứ tiếng của nội dung thư, null nếu không nhận ra (ví dụ tiếng Anh, hay thư chỉ có ảnh).
 * Vài tên riêng có dấu trong thư tiếng Anh, hay một câu "我爱你" trong thư tiếng Việt, không đổi kết quả.
 */
export function detectContentLanguage(text: string): ViewerLocale | null {
  // Đếm theo từ: thư tiếng Việt thường > 60% số từ có dấu; thư tiếng Anh chen vài tên riêng
  // (Hương, Đà Nẵng) chỉ khoảng 15%.
  const latinWords = text.match(/\p{Script=Latin}+/gu) ?? [];
  const vietnamese = latinWords.filter((word) => new RegExp(VIETNAMESE.source, "iu").test(word)).length;
  const hangul = count(text, HANGUL);
  const kana = count(text, KANA);
  const han = count(text, HAN);
  const cjk = hangul + kana + han;
  const isVietnamese = vietnamese >= 2 && vietnamese / latinWords.length >= 0.3;
  if (cjk >= 2 && (!isVietnamese || cjk > vietnamese)) {
    if (hangul >= kana + han) return "ko";
    return kana >= 2 ? "ja" : "zh";
  }
  return isVietnamese ? "vi" : null;
}

/** Chuỗi trông như chữ người viết: có khoảng trắng hoặc ký tự ngoài ASCII (bỏ id, màu, URL, tên kiểu). */
const looksLikeProse = (value: string) => /\s/.test(value) || /[^\x00-\x7F]/.test(value);

function collectText(value: unknown, out: string[]) {
  if (typeof value === "string") {
    if (looksLikeProse(value)) out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectText(item, out);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) collectText(item, out);
  }
}

/** Chữ người gửi viết: tiêu đề, phần trang web đang bật, các khối và chữ trên thiệp. */
export function letterText(letter: Pick<LetterPayload, "title" | "canvas_data" | "web_config">): string {
  const web = letter.web_config;
  const out: string[] = [];
  collectText(
    [
      letter.title,
      web.sections?.filter((section) => section.enabled),
      Object.values(web.blocks).filter((block) => block?.enabled),
      letter.canvas_data.faces,
    ],
    out,
  );
  return out.join("\n");
}

/**
 * Ngôn ngữ giao diện trang người nhận.
 * 1. Người gửi chọn cố định thì theo đó.
 * 2. "Tự động": thư viết tiếng Việt/Trung/Nhật/Hàn thì theo đúng thứ tiếng đó.
 * 3. Không nhận ra: theo ngôn ngữ máy người nhận (Accept-Language).
 * 4. Máy dùng thứ tiếng chưa hỗ trợ: tiếng Anh. Thư không có chữ và không biết máy: tiếng Việt.
 */
export function resolveViewerLocale(
  setting: LetterLocale | undefined,
  text: string,
  acceptLanguage: string | null | undefined,
): { locale: ViewerLocale; lang: string } {
  const content = detectContentLanguage(text);
  const locale =
    setting && setting !== "auto"
      ? setting
      : (content ??
        pickBrowserLocale(acceptLanguage) ??
        (acceptLanguage || count(text, LATIN) > 0 ? "en" : "vi"));
  // lang theo nội dung khi nhận ra được, để chữ Hán trong thư tiếng Nhật vẽ đúng kiểu Nhật.
  return { locale, lang: LANG_TAGS[content ?? locale] };
}

export function letterLocale(
  letter: Pick<LetterPayload, "title" | "canvas_data" | "web_config">,
  acceptLanguage: string | null | undefined,
) {
  return resolveViewerLocale(letter.web_config.locale, letterText(letter), acceptLanguage);
}

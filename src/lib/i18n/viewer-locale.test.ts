import { describe, expect, it } from "vitest";
import { formatEventDate } from "@/lib/event";
import { buildPreviewLetter } from "@/lib/preview-samples";
import { TEMPLATE_LIBRARY } from "@/lib/templates";
import { webConfigSchema } from "@/lib/validation";
import {
  detectContentLanguage,
  letterLocale,
  letterText,
  pickBrowserLocale,
  resolveViewerLocale,
} from "./viewer-locale";
import { formatViewerDate, VIEWER_STRINGS } from "./viewer-strings";

describe("pickBrowserLocale", () => {
  it("lấy thứ tiếng hỗ trợ đầu tiên theo trọng số q", () => {
    expect(pickBrowserLocale("ja-JP,ja;q=0.9,en-US;q=0.8")).toBe("ja");
    expect(pickBrowserLocale("fr-FR,fr;q=0.9,ko;q=0.8,en;q=0.7")).toBe("ko");
    expect(pickBrowserLocale("en;q=0.5,zh-TW;q=0.9")).toBe("zh");
    expect(pickBrowserLocale("vi-VN,vi;q=0.9")).toBe("vi");
  });

  it("không có hoặc không hỗ trợ thì null", () => {
    expect(pickBrowserLocale(null)).toBeNull();
    expect(pickBrowserLocale("")).toBeNull();
    expect(pickBrowserLocale("fr-FR,de;q=0.8")).toBeNull();
    expect(pickBrowserLocale("ja;q=0")).toBeNull();
  });
});

describe("detectContentLanguage", () => {
  it("nhận ra tiếng Việt, Trung, Nhật, Hàn", () => {
    expect(detectContentLanguage("Gửi cậu, cảm ơn vì đã luôn ở bên mình suốt một năm qua.")).toBe("vi");
    expect(detectContentLanguage("谢谢你一直陪在我身边，圣诞快乐！")).toBe("zh");
    expect(detectContentLanguage("いつもそばにいてくれてありがとう。メリークリスマス！")).toBe("ja");
    expect(detectContentLanguage("항상 곁에 있어 줘서 고마워. 메리 크리스마스!")).toBe("ko");
  });

  it("tiếng Anh có tên riêng tiếng Việt vẫn không bị coi là tiếng Việt", () => {
    expect(
      detectContentLanguage(
        "Dear Hương, thank you for every little moment this year. I can't wait to see you again in Đà Nẵng.",
      ),
    ).toBeNull();
    expect(detectContentLanguage("")).toBeNull();
  });

  it("một câu chữ Hán chen trong thư tiếng Việt không đổi kết quả", () => {
    expect(
      detectContentLanguage("Mình muốn nói với cậu một điều thật lòng, giống như câu 我爱你 vậy đó."),
    ).toBe("vi");
  });
});

describe("resolveViewerLocale", () => {
  const english = "Dear Anna, thank you for this wonderful year together.";

  it("người gửi chọn cố định thì luôn theo đó", () => {
    expect(resolveViewerLocale("ko", "Gửi cậu, cảm ơn cậu nhiều lắm.", "vi-VN").locale).toBe("ko");
  });

  it("tự động: nội dung tiếng Việt thì giữ tiếng Việt dù máy dùng tiếng Anh", () => {
    expect(resolveViewerLocale("auto", "Gửi cậu, cảm ơn cậu nhiều lắm nhé.", "en-US").locale).toBe("vi");
    expect(resolveViewerLocale(undefined, "Gửi cậu, cảm ơn cậu nhiều lắm nhé.", "en-US").locale).toBe(
      "vi",
    );
  });

  it("tự động: nội dung chưa nhận ra thì theo máy, máy lạ thì tiếng Anh", () => {
    expect(resolveViewerLocale("auto", english, "ja-JP,ja;q=0.9").locale).toBe("ja");
    expect(resolveViewerLocale("auto", english, "fr-FR").locale).toBe("en");
    expect(resolveViewerLocale("auto", english, null).locale).toBe("en");
    expect(resolveViewerLocale("auto", "", null).locale).toBe("vi");
  });

  it("lang theo nội dung để chữ Hán vẽ đúng kiểu Nhật", () => {
    const result = resolveViewerLocale("zh", "いつもありがとう、大好きです。", "zh-CN");
    expect(result.locale).toBe("zh");
    expect(result.lang).toBe("ja");
    expect(resolveViewerLocale("auto", english, "zh-CN").lang).toBe("zh-CN");
  });
});

describe("letterText và mẫu có sẵn", () => {
  it("chỉ lấy chữ người viết, bỏ id, màu, URL", () => {
    const letter = buildPreviewLetter("confession");
    const text = letterText(letter);
    expect(text).not.toMatch(/#[0-9a-f]{6}/i);
    expect(text).not.toContain("https://");
  });

  it("mọi mẫu (đều viết tiếng Việt) tự động ra tiếng Việt, dù máy dùng tiếng Nhật", () => {
    for (const template of TEMPLATE_LIBRARY) {
      expect(letterLocale(buildPreviewLetter(template.id), "ja-JP").locale, template.id).toBe("vi");
    }
  });

  it("web_config nhận trường locale hợp lệ và từ chối giá trị lạ", () => {
    const web = buildPreviewLetter("confession").web_config;
    expect(webConfigSchema.safeParse({ ...web, locale: "ja" }).success).toBe(true);
    expect(webConfigSchema.safeParse({ ...web, locale: "fr" }).success).toBe(false);
  });
});

describe("VIEWER_STRINGS", () => {
  const locales = Object.keys(VIEWER_STRINGS) as (keyof typeof VIEWER_STRINGS)[];

  it("đủ 5 thứ tiếng, không câu nào rỗng, câu có tên đều chứa tên", () => {
    expect(locales.sort()).toEqual(["en", "ja", "ko", "vi", "zh"]);
    for (const locale of locales) {
      for (const [key, value] of Object.entries(VIEWER_STRINGS[locale])) {
        const sample =
          typeof value === "function" ? (value as (arg: unknown) => string)(key === "dayUnit" ? 2 : "Xyz") : value;
        const parts = Array.isArray(sample) ? sample : [sample];
        expect(parts.length, `${locale}.${key}`).toBeGreaterThan(0);
        for (const part of parts) expect(String(part).trim(), `${locale}.${key}`).not.toBe("");
        if (typeof value === "function" && key !== "dayUnit" && key !== "metaTitle" && key !== "metaDescription") {
          expect(String(sample), `${locale}.${key}`).toContain("Xyz");
        }
      }
    }
  });

  it("tiếng Anh chia số ít / số nhiều cho ngày", () => {
    expect(VIEWER_STRINGS.en.dayUnit(1)).toBe("day");
    expect(VIEWER_STRINGS.en.dayUnit(365)).toBe("days");
  });

  it("định dạng ngày theo thứ tiếng; tiếng Việt giữ dạng cũ", () => {
    const date = new Date(2026, 11, 25);
    expect(formatViewerDate(date, "vi")).toBe("25/12/2026");
    expect(formatViewerDate(date, "en")).toBe("25 December 2026");
    expect(formatViewerDate(date, "ja")).toBe("2026年12月25日");
    expect(formatViewerDate(date, "ko")).toContain("2026");
  });

  it("ngày giờ RSVP theo thứ tiếng, không lệch múi giờ", () => {
    expect(formatEventDate("2027-01-10T17:30")).toBe("17:30, Chủ Nhật, 10/01/2027");
    const en = formatEventDate("2027-01-10T17:30", "en");
    expect(en).toContain("Sunday");
    expect(en).toContain("17:30");
    expect(formatEventDate("2027-01-10T17:30", "ja")).toContain("17:30");
  });
});

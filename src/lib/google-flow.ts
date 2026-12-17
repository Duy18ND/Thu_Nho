import type { TemplateType } from "@/types/letter";

export const GOOGLE_FLOW_URL = "https://flow.google";

export type FlowStyleId = "watercolor" | "film" | "chibi" | "vintage";
export type FlowTarget = "card" | "web";

export interface FlowStyleOption {
  id: FlowStyleId;
  label: string;
  cue: string;
}

export interface FlowPreset {
  id: string;
  label: string;
  subject: string;
}

export const FLOW_STYLES: readonly FlowStyleOption[] = [
  {
    id: "watercolor",
    label: "Màu nước",
    cue: "delicate hand-painted watercolor stationery illustration, fine ink outlines, soft warm pastel washes",
  },
  {
    id: "film",
    label: "Ảnh phim",
    cue: "warm sunlit 35mm analog film editorial photography, soft natural bokeh, gentle grain",
  },
  {
    id: "chibi",
    label: "Chibi dễ thương",
    cue: "cute cozy Japanese stationery chibi illustration, soft pastel palette, charming hand-drawn lines",
  },
  {
    id: "vintage",
    label: "Cổ điển",
    cue: "refined vintage botanical stationery art, warm cream and muted burgundy tones, timeless editorial feel",
  },
] as const;

export const FLOW_PRESETS: Record<TemplateType, readonly FlowPreset[]> = {
  confession: [
    {
      id: "wax-letter",
      label: "Phong bì dấu sáp",
      subject:
        "a cream handmade love letter envelope sealed with a burgundy heart wax seal beside dried baby's breath flowers",
    },
    {
      id: "rainy-coffee",
      label: "Cà phê ngày mưa",
      subject:
        "two cozy ceramic latte cups with heart foam on a sunlit wooden table by a rain-streaked cafe window",
    },
    {
      id: "paper-crane",
      label: "Hạc giấy & trái tim",
      subject: "a delicate blush origami paper crane gently carrying a small crimson heart",
    },
  ],
  wedding: [
    {
      id: "rings-peony",
      label: "Nhẫn cưới & hoa",
      subject:
        "two brushed gold wedding rings nestled beside white peonies, blush roses and sage eucalyptus on ivory linen",
    },
    {
      id: "champagne",
      label: "Nâng ly champagne",
      subject:
        "two crystal champagne flutes clinking softly with golden sparkles and floating white flower petals",
    },
    {
      id: "bouquet",
      label: "Bó hoa cưới",
      subject:
        "a romantic white peony and dusty rose bridal bouquet tied with a flowing cream silk ribbon",
    },
  ],
  dinner: [
    {
      id: "candle-table",
      label: "Bàn tiệc nến ấm",
      subject:
        "an intimate evening wooden bistro table with glowing cream taper candles, ceramic plates and warm fairy lights",
    },
    {
      id: "ramen-cake",
      label: "Mì nóng & bánh ngọt",
      subject:
        "a steaming artisan ceramic bowl of ramen beside a fluffy strawberry shortcake slice on a warm wooden counter",
    },
    {
      id: "matcha-boba",
      label: "Matcha & trà sữa",
      subject:
        "an iced matcha latte and a brown-sugar boba milk tea glass clinking cheerfully with tiny sparkles",
    },
  ],
  holiday: [
    {
      id: "vintage-cake",
      label: "Bánh sinh nhật",
      subject:
        "a charming miniature pastel vintage birthday cake decorated with red cherries, pink bows and one glowing candle",
    },
    {
      id: "noel-wreath",
      label: "Vòng thông Noel",
      subject:
        "a cozy evergreen Christmas pine wreath with a deep crimson velvet bow, holly berries and twinkling warm fairy lights",
    },
    {
      id: "tet-apricot",
      label: "Lì xì & hoa mai",
      subject:
        "a crimson Vietnamese Lunar New Year lucky envelope adorned with a blooming golden apricot blossom branch",
    },
  ],
};

/**
 * Ghép câu prompt hoàn chỉnh để người dùng copy và dán thẳng vào Google Flow (flow.google).
 * Tự tối ưu bố cục cho bản in thiệp (nền sạch, dễ cắt/ghép) hoặc ảnh bìa trang web (khung 4:3).
 */
export function buildGoogleFlowPrompt({
  occasion,
  style,
  subject,
  target,
}: {
  occasion: TemplateType;
  style: FlowStyleId;
  subject?: string;
  target: FlowTarget;
}): string {
  const chosenStyle = FLOW_STYLES.find((item) => item.id === style) ?? FLOW_STYLES[0];
  const fallbackSubject = FLOW_PRESETS[occasion][0].subject;
  const cleanSubject = subject?.trim() || fallbackSubject;
  const framing =
    target === "card"
      ? "centered composition with generous breathing margin, crisp stationery print quality, clean pure white background"
      : "4:3 landscape composition, harmonious warm lighting, balanced negative space";
  return `${cleanSubject}, ${chosenStyle.cue}, ${framing}, no text, no letters, no watermark`;
}

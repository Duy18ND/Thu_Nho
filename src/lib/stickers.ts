import type { TemplateType } from "@/types/letter";
import type { IconCategory } from "./icons";
import list from "./stickers.json";

export const STICKER_SIZE_PX = 400;

export const MEMES = list.map(({ id, label }) => ({
  id,
  label,
  src: `/stickers/memes/${id}.webp`,
}));

export interface ArtSticker {
  id: string;
  label: string;
  occasion: TemplateType;
  src: string;
}

const ART_LIST: readonly { id: string; label: string; occasion: TemplateType }[] = [
  { id: "wax-love-letter", label: "Phong bì dấu sáp", occasion: "confession" },
  { id: "paper-crane-heart", label: "Hạc giấy trái tim", occasion: "confession" },
  { id: "coffee-date-cups", label: "Cà phê hẹn hò", occasion: "confession" },
  { id: "wedding-rings-floral", label: "Nhẫn cưới & hoa", occasion: "wedding" },
  { id: "champagne-toast", label: "Nâng ly champagne", occasion: "wedding" },
  { id: "bridal-bouquet", label: "Bó hoa cưới", occasion: "wedding" },
  { id: "cozy-ramen-bowl", label: "Tô mì ấm nóng", occasion: "dinner" },
  { id: "strawberry-cake-slice", label: "Bánh kem dâu", occasion: "dinner" },
  { id: "matcha-boba-cup", label: "Matcha & trà sữa", occasion: "dinner" },
  { id: "birthday-candle-cake", label: "Bánh sinh nhật", occasion: "holiday" },
  { id: "noel-pine-wreath", label: "Vòng thông Noel", occasion: "holiday" },
  { id: "tet-apricot-envelope", label: "Lì xì hoa mai", occasion: "holiday" },
];

/** 12 sticker minh họa vẽ tay màu nước nền trong suốt (tạo bằng Nano Banana / Google Flow). */
export const ART_STICKERS: ArtSticker[] = ART_LIST.map((item) => ({
  ...item,
  src: `/stickers/art/${item.id}.webp`,
}));

export const ALL_STICKERS = [...MEMES, ...ART_STICKERS];

export type StickerTab = IconCategory | "art" | "meme";

/** Tab mở sẵn theo ngữ cảnh của mẫu thư (FR-04). */
export const DEFAULT_STICKER_TAB: Record<TemplateType, StickerTab> = {
  confession: "minimal",
  wedding: "minimal",
  dinner: "meme",
  holiday: "meme",
};

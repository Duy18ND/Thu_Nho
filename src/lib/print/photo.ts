import { PRINT_CONFIG } from "@/lib/print-config";
import type { Rect } from "./layout";

/**
 * In ở tiệm ảnh, cho người không có máy in giấy dày: một tấm ảnh 10x15 (khổ 4R, 102 x 152 mm)
 * dựng đứng, gập đôi theo cạnh dài thành tấm thiệp khoảng 102 x 76 mm. Không có phong bì.
 */
export const PHOTO_MM = { width: 102, height: 152 } as const;
/** 300 dpi, đủ nét cho máy in ảnh. */
export const PHOTO_PX_PER_MM = 300 / 25.4;
/** Vạch gập ngắn ở hai mép trái phải, đủ dài để còn thấy khi tiệm cắt lẹm 1–2 mm. */
export const FOLD_TICK_MM = 4;

export interface PhotoSlot extends Rect {
  /** Mặt sau xoay 180° để sau khi gập ra sau vẫn đọc xuôi chiều. */
  rotate: 0 | 180;
  /** Nửa tấm ảnh chứa mặt này; vẽ cắt theo nửa này để hai mặt không lấn qua nếp gập. */
  clip: Rect;
}

/**
 * Vị trí ảnh mặt thiệp (đã có tràn màu 2 mm mỗi phía) trên tấm ảnh, đơn vị mm.
 * Nửa trên: mặt sau (có QR), xoay 180°. Nửa dưới: mặt trước. Ảnh phủ kín mỗi nửa: phần bị
 * cắt chỉ là tràn màu, chữ và QR nằm trong lề an toàn nên không bị mất.
 */
export function photoPrintLayout() {
  const { width: faceWidth, height: faceHeight } = PRINT_CONFIG.CARD_FACE_MM;
  const bleed = PRINT_CONFIG.BLEED_MM;
  const half = PHOTO_MM.height / 2;
  const partWidth = faceWidth + bleed * 2;
  const partHeight = faceHeight + bleed * 2;
  const scale = Math.max(PHOTO_MM.width / partWidth, half / partHeight);
  const width = partWidth * scale;
  const height = partHeight * scale;
  const x = (PHOTO_MM.width - width) / 2;
  const top: Rect = { x: 0, y: 0, width: PHOTO_MM.width, height: half };
  const bottom: Rect = { x: 0, y: half, width: PHOTO_MM.width, height: half };
  const slot = (area: Rect, rotate: 0 | 180): PhotoSlot => ({
    x,
    y: area.y + (half - height) / 2,
    width,
    height,
    rotate,
    clip: area,
  });
  return {
    scale,
    foldY: half,
    back: slot(top, 180),
    front: slot(bottom, 0),
  };
}

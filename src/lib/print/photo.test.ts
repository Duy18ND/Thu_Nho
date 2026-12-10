import { describe, expect, it } from "vitest";
import { PRINT_CONFIG } from "@/lib/print-config";
import { PHOTO_MM, photoPrintLayout } from "./photo";

const layout = photoPrintLayout();
const { CARD_FACE_MM: face, BLEED_MM: bleed, CANVAS } = PRINT_CONFIG;
const mmPerPx = face.width / CANVAS.width;

/** Vùng cắt (không gồm tràn màu) của một mặt trên tấm ảnh. */
const trim = (slot: typeof layout.front) => ({
  x: slot.x + bleed * layout.scale,
  y: slot.y + bleed * layout.scale,
  width: face.width * layout.scale,
  height: face.height * layout.scale,
});

describe("in ở tiệm ảnh 10x15", () => {
  it("hai mặt phủ kín hai nửa tấm ảnh, gập đúng giữa", () => {
    expect(layout.foldY).toBe(PHOTO_MM.height / 2);
    for (const slot of [layout.front, layout.back]) {
      expect(slot.x).toBeLessThanOrEqual(0);
      expect(slot.x + slot.width).toBeGreaterThanOrEqual(PHOTO_MM.width);
      expect(slot.y).toBeLessThanOrEqual(slot.clip.y + 1e-9);
      expect(slot.y + slot.height).toBeGreaterThanOrEqual(slot.clip.y + slot.clip.height - 1e-9);
    }
    expect(layout.back.clip.y + layout.back.clip.height).toBe(layout.front.clip.y);
  });

  it("mặt sau xoay 180° để gập ra sau vẫn đọc xuôi; mặt trước giữ nguyên", () => {
    expect(layout.back.rotate).toBe(180);
    expect(layout.front.rotate).toBe(0);
    expect(layout.back.clip.y).toBe(0);
  });

  it("lề an toàn của thiệp cách mép ảnh và nếp gập ít nhất 3 mm (tiệm có thể cắt lẹm)", () => {
    const safe = CANVAS.safeMarginPx * mmPerPx * layout.scale;
    for (const slot of [layout.front, layout.back]) {
      const t = trim(slot);
      expect(t.x + safe).toBeGreaterThanOrEqual(3);
      expect(PHOTO_MM.width - (t.x + t.width - safe)).toBeGreaterThanOrEqual(3);
      expect(t.y + safe - slot.clip.y).toBeGreaterThanOrEqual(3);
      expect(slot.clip.y + slot.clip.height - (t.y + t.height - safe)).toBeGreaterThanOrEqual(3);
    }
  });

  it("thiệp chỉ thu nhỏ chút ít, mã QR nhỏ nhất vẫn rộng trên 14 mm", () => {
    expect(layout.scale).toBeGreaterThan(0.95);
    expect(layout.scale).toBeLessThanOrEqual(1);
    expect(CANVAS.minQrPx * mmPerPx * layout.scale).toBeGreaterThan(14);
  });
});

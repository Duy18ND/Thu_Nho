import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { samplePayload } from "@/lib/test-fixtures";
import {
  collectWebImageUrls,
  isBuiltInSampleImage,
  letterPayloadSchema,
} from "@/lib/validation";
import { SAMPLE_COVER_SRC } from "@/lib/web-defaults";
import { TEMPLATE_TYPES } from "@/types/letter";
import { ALL_STICKERS, ART_STICKERS, MEMES, STICKER_SIZE_PX } from "./stickers";

describe("kho sticker meme & minh họa", () => {
  it("có 20-30 sticker meme và 12 sticker minh họa, id không trùng", () => {
    expect(MEMES.length).toBeGreaterThanOrEqual(20);
    expect(MEMES.length).toBeLessThanOrEqual(30);
    expect(ART_STICKERS).toHaveLength(12);
    expect(new Set(ALL_STICKERS.map((m) => m.id)).size).toBe(ALL_STICKERS.length);
  });

  it("mỗi sticker có file WebP <= 30KB", () => {
    for (const sticker of ALL_STICKERS) {
      const path = fileURLToPath(new URL(`../../public${sticker.src}`, import.meta.url));
      expect(existsSync(path), sticker.src).toBe(true);
      expect(statSync(path).size, sticker.src).toBeLessThanOrEqual(30 * 1024);
    }
  });

  it("đường dẫn sticker qua được validation của server", () => {
    const payload = samplePayload();
    payload.canvas_data.faces.front.elements = ALL_STICKERS.map((sticker, i) => ({
      id: sticker.id,
      type: "sticker_img",
      src: sticker.src,
      x: 0,
      y: 0,
      width: STICKER_SIZE_PX,
      height: STICKER_SIZE_PX,
      rotation: 0,
      zIndex: i,
    }));
    expect(letterPayloadSchema.safeParse(payload).success).toBe(true);
  });

  it("4 ảnh bìa mẫu có sẵn WebP <= 80KB, qua validation và không tính vào hạn mức upload", () => {
    for (const type of TEMPLATE_TYPES) {
      const src = SAMPLE_COVER_SRC[type];
      expect(isBuiltInSampleImage(src), src).toBe(true);
      const path = fileURLToPath(new URL(`../../public${src}`, import.meta.url));
      expect(existsSync(path), src).toBe(true);
      expect(statSync(path).size, src).toBeLessThanOrEqual(80 * 1024);
    }
    const payload = samplePayload();
    payload.web_config.sections = [
      {
        id: "hero-sample",
        type: "hero",
        enabled: true,
        image: { src: SAMPLE_COVER_SRC.confession, fit: "cover" },
        lead: "Lời mở đầu mẫu",
      },
    ];
    expect(letterPayloadSchema.safeParse(payload).success).toBe(true);
    expect(collectWebImageUrls(payload.web_config)).toEqual([]);
  });
});

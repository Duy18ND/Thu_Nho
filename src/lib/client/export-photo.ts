"use client";

import { PRINT_CONFIG } from "@/lib/print-config";
import { PHOTO_MM, PHOTO_PX_PER_MM, FOLD_TICK_MM, photoPrintLayout, type PhotoSlot } from "@/lib/print/photo";
import type { CanvasData, CardFace } from "@/types/letter";
import { renderCardFace, withEdgeBleed } from "./export-pdf";

export interface PhotoPrintInput {
  canvas: CanvasData;
  qrUrl: string;
  /** false: bỏ nền thiệp (giống tùy chọn của bộ in PDF). */
  background: boolean;
}

/** Tấm ảnh 10x15 (300 dpi): mặt sau xoay ngược ở nửa trên, mặt trước ở nửa dưới. */
export async function renderPhotoPrint(input: PhotoPrintInput): Promise<HTMLCanvasElement> {
  const face = (side: CardFace) =>
    // pixelRatio 1 (khoảng 16 px/mm) đã dư cho ảnh 300 dpi (khoảng 12 px/mm).
    renderCardFace(side, input.qrUrl, input.background, 1).then((part) =>
      withEdgeBleed(part, PRINT_CONFIG.BLEED_MM),
    );
  const [front, back] = await Promise.all([
    face(input.canvas.faces.front),
    face(input.canvas.faces.inside),
  ]);

  const px = PHOTO_PX_PER_MM;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(PHOTO_MM.width * px);
  canvas.height = Math.round(PHOTO_MM.height * px);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = "high";

  const draw = (image: HTMLCanvasElement, slot: PhotoSlot) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(slot.clip.x * px, slot.clip.y * px, slot.clip.width * px, slot.clip.height * px);
    ctx.clip();
    ctx.translate((slot.x + slot.width / 2) * px, (slot.y + slot.height / 2) * px);
    if (slot.rotate === 180) ctx.rotate(Math.PI);
    ctx.drawImage(image, (-slot.width / 2) * px, (-slot.height / 2) * px, slot.width * px, slot.height * px);
    ctx.restore();
  };
  const layout = photoPrintLayout();
  draw(back.canvas, layout.back);
  draw(front.canvas, layout.front);

  // Vạch gập: viền trắng + lõi sẫm để thấy được trên cả nền sáng lẫn nền tối.
  const y = layout.foldY * px;
  for (const [x0, x1] of [
    [0, FOLD_TICK_MM],
    [PHOTO_MM.width - FOLD_TICK_MM, PHOTO_MM.width],
  ]) {
    for (const [color, width] of [
      ["#ffffff", 0.6],
      ["#2b2623", 0.25],
    ] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width * px;
      ctx.beginPath();
      ctx.moveTo(x0 * px, y);
      ctx.lineTo(x1 * px, y);
      ctx.stroke();
    }
  }
  return canvas;
}

export async function exportPhotoPrint(input: PhotoPrintInput & { fileName: string }) {
  const canvas = await renderPhotoPrint(input);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("Không tạo được ảnh in."))),
      "image/jpeg",
      0.92,
    ),
  );
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: url, download: input.fileName });
  link.click();
  // Đợi trình duyệt bắt đầu tải rồi mới thu hồi.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

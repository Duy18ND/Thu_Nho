"use client";

import { ImageDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { PhotoPrintInput } from "@/lib/client/export-photo";

/**
 * Cách in thứ hai cho người không có máy in giấy dày: tải một ảnh JPG 10x15 rồi mang ra tiệm ảnh.
 * Chỉ có thiệp (gập đôi), không có phong bì.
 */
export function PhotoPrintButton({ input, fileName }: { input: PhotoPrintInput; fileName: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function download() {
    setBusy(true);
    setError(undefined);
    try {
      // Konva nặng, chỉ tải khi bấm nút.
      const { exportPhotoPrint } = await import("@/lib/client/export-photo");
      await exportPhotoPrint({ ...input, fileName });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không tạo được ảnh in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <Button type="button" variant="outline" disabled={busy} onClick={download}>
        <ImageDown /> {busy ? "Đang tạo ảnh..." : "Tải ảnh in ở tiệm ảnh (10×15)"}
      </Button>
      <p className="text-xs text-muted-foreground">
        Không có máy in giấy dày? Gửi ảnh này cho tiệm ảnh, dặn <strong>in khổ 10×15, tràn viền,
        không cắt ảnh</strong>. Gập đôi theo hai vạch nhỏ ở mép, mặt trước ra ngoài. Cách này chỉ có
        thiệp, không kèm phong bì.
      </p>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

import { Check, ChevronDown, Copy, ExternalLink, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useEditorStore } from "@/lib/editor/store";
import {
  buildGoogleFlowPrompt,
  FLOW_PRESETS,
  FLOW_STYLES,
  GOOGLE_FLOW_URL,
  type FlowStyleId,
  type FlowTarget,
} from "@/lib/google-flow";
import { cn } from "@/lib/utils";
import { inputClass } from "./ui";

/**
 * Trợ lý gợi ý prompt tạo ảnh riêng bằng Google Flow (0đ chi phí API).
 * Đặt gọn dạng hộp đóng/mở ngay dưới nút Thêm ảnh ở cả bản in và trang web.
 */
export function GoogleFlowPromptHelper({ target }: { target: FlowTarget }) {
  const occasion = useEditorStore((s) => s.doc.template_type);
  const presets = FLOW_PRESETS[occasion];
  const [open, setOpen] = useState(false);
  const [style, setStyle] = useState<FlowStyleId>(target === "card" ? "watercolor" : "film");
  const [selectedPresetId, setSelectedPresetId] = useState<string>("");
  const [customSubject, setCustomSubject] = useState("");
  const [copied, setCopied] = useState(false);

  const activePreset = presets.find((p) => p.id === selectedPresetId) ?? presets[0];
  const prompt = buildGoogleFlowPrompt({
    occasion,
    style,
    subject: customSubject.trim() || activePreset.subject,
    target,
  });

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Bỏ qua khi trình duyệt không cho truy cập clipboard.
    }
  }

  return (
    <div className="rounded-lg border border-primary/20 bg-accent/35">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-primary hover:bg-accent/60"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles aria-hidden className="size-3.5 shrink-0" />
          Chưa có ảnh? Gợi ý tạo ảnh bằng Google Flow
        </span>
        <ChevronDown
          aria-hidden
          className={cn("size-3.5 shrink-0 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div className="space-y-2.5 border-t border-primary/15 p-3 text-xs">
          <div className="space-y-1">
            <p className="font-medium text-muted-foreground">Ý tưởng nhanh theo dịp</p>
            <div className="flex flex-wrap gap-1.5">
              {presets.map((preset) => {
                const active = !customSubject.trim() && activePreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedPresetId(preset.id);
                      setCustomSubject("");
                    }}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-card text-foreground hover:bg-accent",
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <p className="font-medium text-muted-foreground">Phong cách</p>
            <div className="flex flex-wrap gap-1.5">
              {FLOW_STYLES.map((item) => {
                const active = style === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStyle(item.id)}
                    className={cn(
                      "rounded-md border px-2 py-1 text-[11px] transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-card text-foreground hover:bg-accent",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <input
            type="text"
            aria-label="Ý tưởng ảnh riêng của bạn"
            placeholder="Hoặc gõ ý tưởng riêng (VD: hai đứa ngồi quán cà phê mưa)..."
            maxLength={140}
            value={customSubject}
            onChange={(event) => setCustomSubject(event.target.value)}
            className={inputClass}
          />

          <p className="rounded-md border bg-card p-2 text-[11px] leading-relaxed text-muted-foreground select-all">
            {prompt}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" variant="default" onClick={copyPrompt}>
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied ? "Đã sao chép prompt" : "Sao chép prompt"}
            </Button>
            <a
              href={GOOGLE_FLOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <ExternalLink className="size-3.5" /> Mở Google Flow
            </a>
          </div>

          <p className="text-[11px] text-muted-foreground">
            Mở Google Flow bằng tài khoản Google, dán prompt để tạo ảnh miễn phí rồi tải về và bấm{" "}
            <strong>Thêm ảnh</strong> ở trên.
          </p>
        </div>
      )}
    </div>
  );
}

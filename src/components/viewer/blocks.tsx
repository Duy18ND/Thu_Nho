"use client";

import { Check, Copy, MapPin, Send } from "lucide-react";
import { useState, type ReactNode } from "react";
import { inputClass } from "@/components/editor/ui";
import { Button, buttonVariants } from "@/components/ui/button";
import { runCelebration } from "@/lib/celebrate";
import { sendResponse } from "@/lib/client/api";
import { formatEventDate, mapsLink } from "@/lib/event";
import type { ResponseInput } from "@/lib/validation";
import type { WebCelebrateEffect, WebConfig, WebIntensity } from "@/types/letter";
import { useViewerLocale, useViewerStrings } from "./ViewerLocale";

type Blocks = Required<WebConfig["blocks"]>;
interface BlockProps {
  slug: string;
  recipient: string;
  /** Chế độ xem thử (/xem-thu/[mau]): mô phỏng phản hồi, không gọi API lưu DB. */
  preview?: boolean;
}

/** Gửi một phản hồi; giữ trạng thái đang gửi, lỗi và đã gửi xong. */
function useResponse(slug: string, preview?: boolean) {
  const locale = useViewerLocale();
  const text = useViewerStrings();
  const [state, setState] = useState<{ busy?: boolean; error?: string; sent?: ResponseInput }>({});
  async function send(input: ResponseInput) {
    if (state.busy) return false;
    if (preview) {
      setState({ sent: input });
      return true;
    }
    setState({ busy: true });
    try {
      await sendResponse(slug, input);
      setState({ sent: input });
      return true;
    } catch (cause) {
      // Lỗi từ máy chủ viết bằng tiếng Việt: thứ tiếng khác dùng câu chung.
      setState({
        error: locale === "vi" && cause instanceof Error ? cause.message : text.sendFailed,
      });
      return false;
    }
  }
  return { ...state, send };
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 rounded-xl border bg-card p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Problem({ message }: { message?: string }) {
  return message ? (
    <p role="alert" className="text-sm text-destructive">
      {message}
    </p>
  ) : null;
}

function CopySummaryButton({ text: summary }: { text: string }) {
  const text = useViewerStrings();
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(summary);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          // Bỏ qua khi trình duyệt không hỗ trợ clipboard.
        }
      }}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {copied ? text.copied : text.copyForChat}
    </Button>
  );
}

function Thanks({ children, copyText }: { children: ReactNode; copyText?: string }) {
  const text = useViewerStrings();
  return (
    <div role="status" className="space-y-2.5 rounded-lg border border-primary/20 bg-accent/50 p-3.5">
      <p className="font-medium text-primary">{children}</p>
      <p className="text-xs text-muted-foreground">{text.sentToWriter}</p>
      {copyText && <CopySummaryButton text={copyText} />}
    </div>
  );
}

function nextDodgeOffset(prev: { x: number; y: number }) {
  for (let i = 0; i < 6; i++) {
    const x = Math.round((Math.random() - 0.5) * 210);
    const y = Math.round((Math.random() - 0.5) * 84);
    if (Math.hypot(x - prev.x, y - prev.y) >= 65) return { x, y };
  }
  return { x: prev.x >= 0 ? -90 : 90, y: prev.y >= 0 ? -36 : 36 };
}

export function AcceptBlock({
  slug,
  recipient,
  preview,
  editing = false,
  celebrate = "confetti",
  intensity = "medium",
  block,
}: BlockProps & {
  block: Blocks["acceptButton"];
  editing?: boolean;
  celebrate?: WebCelebrateEffect;
  intensity?: WebIntensity;
}) {
  const { busy, error, sent, send } = useResponse(slug, preview);
  const text = useViewerStrings();
  const [dodge, setDodge] = useState({ count: 0, x: 0, y: 0 });
  const [note, setNote] = useState("");
  const name = recipient || undefined;

  async function answer(status: "yes" | "no") {
    const trimmedNote = note.trim() || undefined;
    const ok = await send({
      action_type: "accept",
      status,
      responder_name: name,
      message: trimmedNote,
    });
    if (ok && status === "yes") {
      runCelebration(celebrate, intensity);
    }
  }

  const escape = () =>
    setDodge((cur) => ({ count: cur.count + 1, ...nextDodgeOffset(cur) }));

  // Khi bật bắt buộc Đồng ý (dodgeNo): nút Từ chối chạy mãi không bấm được, nút Đồng ý to dần.
  // Tắt hiệu ứng chạy trốn trong chế độ Sửa của trình soạn (Bấm thử đang tắt) để chọn phần dễ hơn.
  const mustAccept = block.dodgeNo && !editing;
  const yesScale = mustAccept ? Math.min(1.24, 1 + dodge.count * 0.05) : 1;
  const tease =
    mustAccept && dodge.count > 0
      ? text.dodgeLines[(dodge.count - 1) % text.dodgeLines.length]
      : undefined;

  const copyText =
    sent?.action_type === "accept"
      ? [
          text.answeredCopy(sent.status === "yes" ? block.yesText : block.noText),
          sent.message ? `“${sent.message}”` : "",
        ]
          .filter(Boolean)
          .join(" — ")
      : undefined;

  return (
    <Card title={block.question}>
      {sent?.action_type === "accept" ? (
        <Thanks copyText={copyText}>
          {sent.status === "yes"
            ? text.choseYes(block.yesText)
            : text.choseNo(block.noText)}
        </Thanks>
      ) : (
        <div className="space-y-3">
          <input
            className={inputClass}
            aria-label={text.noteAria}
            placeholder={text.notePlaceholder}
            maxLength={300}
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
          <div className="flex min-h-24 flex-wrap items-center justify-center gap-4 py-2">
            <Button
              type="button"
              size="lg"
              disabled={busy}
              className="transition-transform duration-200"
              style={yesScale > 1 ? { transform: `scale(${yesScale})` } : undefined}
              onClick={() => answer("yes")}
            >
              {block.yesText}
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              disabled={busy}
              className="relative transition-transform duration-150"
              style={{ transform: `translate(${dodge.x}px, ${dodge.y}px)` }}
              onPointerEnter={(event) => {
                if (mustAccept && event.pointerType === "mouse") escape();
              }}
              onPointerDown={(event) => {
                if (mustAccept) {
                  event.preventDefault();
                  escape();
                }
              }}
              onClick={(event) => {
                if (mustAccept) {
                  event.preventDefault();
                  escape();
                } else {
                  void answer("no");
                }
              }}
            >
              {block.noText}
            </Button>
          </div>
          {tease && (
            <p role="status" className="text-center text-xs font-medium text-primary">
              {tease}
            </p>
          )}
        </div>
      )}
      <Problem message={error} />
    </Card>
  );
}

export function RsvpBlock({
  slug,
  recipient,
  preview,
  block,
}: BlockProps & { block: Blocks["rsvp"] }) {
  const { busy, error, sent, send } = useResponse(slug, preview);
  const [name, setName] = useState(recipient);
  const [status, setStatus] = useState<"attending" | "not_attending">("attending");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const text = useViewerStrings();
  const locale = useViewerLocale();

  return (
    <Card title={text.rsvpTitle}>
      <div className="space-y-1 text-sm">
        <p className="font-medium">{formatEventDate(block.eventDate, locale)}</p>
        <p>{block.locationName}</p>
        <a
          href={mapsLink(block.mapsUrl, block.locationName)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline", size: "sm", className: "mt-2" })}
        >
          <MapPin /> {text.directions}
        </a>
      </div>

      {sent ? (
        <Thanks>{text.rsvpThanks}</Thanks>
      ) : (
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            void send({
              action_type: "rsvp",
              status,
              guest_count: guests,
              responder_name: name.trim(),
              message,
            });
          }}
        >
          <input
            className={inputClass}
            aria-label={text.yourName}
            placeholder={text.yourName}
            required
            maxLength={100}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <fieldset className="flex gap-4 text-sm">
            <legend className="sr-only">{text.attendLegend}</legend>
            {(
              [
                ["attending", text.attending],
                ["not_attending", text.notAttending],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="rsvp-status"
                  className="accent-primary"
                  checked={status === value}
                  onChange={() => setStatus(value)}
                />
                {label}
              </label>
            ))}
          </fieldset>
          {status === "attending" && (
            <label className="flex items-center gap-2 text-sm">
              {text.guests}
              <select
                className={`${inputClass} w-24`}
                value={guests}
                onChange={(event) => setGuests(Number(event.target.value))}
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          )}
          <textarea
            className={inputClass}
            aria-label={text.wishAria}
            placeholder={text.wishPlaceholder}
            rows={3}
            maxLength={1000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <Button type="submit" disabled={busy || !name.trim()}>
            {busy ? text.sending : text.sendRsvp}
          </Button>
        </form>
      )}
      <Problem message={error} />
    </Card>
  );
}

export function PollBlock({
  slug,
  recipient,
  preview,
  block,
}: BlockProps & { block: Blocks["poll"] }) {
  const { busy, error, sent, send } = useResponse(slug, preview);
  const [choice, setChoice] = useState("");
  const [note, setNote] = useState("");
  const text = useViewerStrings();

  const copyText =
    sent?.action_type === "poll"
      ? [text.pollCopy(sent.poll_option ?? ""), sent.message ? `“${sent.message}”` : ""]
          .filter(Boolean)
          .join(" — ")
      : undefined;

  return (
    <Card title={block.question}>
      {sent?.action_type === "poll" ? (
        <Thanks copyText={copyText}>{text.pollChose(sent.poll_option ?? "")}</Thanks>
      ) : (
        <form
          className="space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            void send({
              action_type: "poll",
              poll_option: choice,
              responder_name: recipient || undefined,
              message: note.trim() || undefined,
            });
          }}
        >
          <fieldset className="space-y-2">
            <legend className="sr-only">{block.question}</legend>
            {block.options.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 rounded-md border p-3 has-checked:border-primary has-checked:bg-accent"
              >
                <input
                  type="radio"
                  name="poll"
                  className="accent-primary"
                  checked={choice === option}
                  onChange={() => setChoice(option)}
                />
                {option}
              </label>
            ))}
          </fieldset>
          <input
            className={inputClass}
            aria-label={text.pollNoteAria}
            placeholder={text.pollNotePlaceholder}
            maxLength={300}
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
          <Button type="submit" disabled={busy || !choice}>
            {busy ? text.sending : text.sendPoll}
          </Button>
        </form>
      )}
      <Problem message={error} />
    </Card>
  );
}

/** Khối xác nhận đã đọc & gửi hồi âm riêng về thẳng tài khoản chủ thiệp. */
export function ReplyBlock({
  slug,
  recipient,
  preview,
  celebrate = "confetti",
  intensity = "medium",
  block,
}: BlockProps & {
  block: Blocks["reply"];
  celebrate?: WebCelebrateEffect;
  intensity?: WebIntensity;
}) {
  const { busy, error, sent, send } = useResponse(slug, preview);
  const text = useViewerStrings();
  const reactions = (block.quickReactions ?? [...text.defaultReactions])
    .map((r) => r.trim())
    .filter(Boolean);
  const [name, setName] = useState(recipient);
  const [reaction, setReaction] = useState(reactions[0] ?? "");
  const [message, setMessage] = useState("");

  const canSend = Boolean(reaction.trim() || message.trim());
  const copyText =
    sent?.action_type === "reply"
      ? [
          text.replyReadMessage,
          sent.reaction ? `(${sent.reaction})` : "",
          sent.message ? `“${sent.message}”` : "",
        ]
          .filter(Boolean)
          .join(" ")
      : undefined;

  return (
    <Card title={block.prompt || text.replyTitle}>
      {sent?.action_type === "reply" ? (
        <Thanks copyText={copyText}>
          {sent.reaction ? text.replySentReaction(sent.reaction) : text.replySent}
        </Thanks>
      ) : (
        <form
          className="space-y-3"
          onSubmit={async (event) => {
            event.preventDefault();
            if (!canSend) return;
            const ok = await send({
              action_type: "reply",
              reaction: reaction.trim() || undefined,
              responder_name: name.trim() || undefined,
              message: message.trim() || undefined,
            });
            if (ok) runCelebration(celebrate, intensity);
          }}
        >
          {reactions.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground">{text.quickReactions}</p>
              <div className="flex flex-wrap gap-2">
                {reactions.map((item) => {
                  const active = reaction === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setReaction(active ? "" : item)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-background text-foreground hover:border-primary/60 hover:bg-accent"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <input
            className={inputClass}
            aria-label={text.yourName}
            placeholder={text.yourNameOptional}
            maxLength={100}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <textarea
            className={inputClass}
            aria-label={text.replyAria}
            placeholder={block.placeholder || text.replyPlaceholder}
            rows={3}
            maxLength={1000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <Button type="submit" disabled={busy || !canSend} className="w-full sm:w-auto">
            <Send className="size-4" />
            {busy ? text.sendingReply : text.sendReply}
          </Button>
        </form>
      )}
      <Problem message={error} />
    </Card>
  );
}

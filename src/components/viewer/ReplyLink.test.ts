import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { PublicLetter, TemplateType } from "@/types/letter";
import { ReplyLink } from "./ReplyLink";

const letter = (type: TemplateType, senderName: string) =>
  ({ template_type: type, web_config: { senderName } }) as unknown as PublicLetter;
const render = (type: TemplateType, senderName: string, preview?: boolean) =>
  renderToStaticMarkup(createElement(ReplyLink, { letter: letter(type, senderName), preview }));

describe("ReplyLink", () => {
  it("thư thật: mời hồi âm, điền sẵn tên người gửi", () => {
    const html = render("confession", " Duy ");
    expect(html).toContain("Viết thư hồi âm cho Duy");
    expect(html).toContain('href="/editor?template=confession&amp;hoi-am=Duy"');
  });

  it("không có tên người gửi vẫn mời hồi âm", () => {
    expect(render("holiday", "")).toContain(">Viết thư hồi âm<");
  });

  it("trang xem thử và thiệp cưới dẫn về trang chủ", () => {
    for (const html of [render("confession", "Duy", true), render("wedding", "Duy")]) {
      expect(html).toContain('href="/"');
      expect(html).toContain("Làm một lá thư miễn phí");
    }
  });
});

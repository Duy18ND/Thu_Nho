import { describe, expect, it } from "vitest";
import { recipientLink, replyHref, sanitizeRecipient } from "./recipient";

describe("?to=", () => {
  it("đổi gạch ngang thành khoảng trắng, giữ dấu tiếng Việt", () => {
    expect(sanitizeRecipient("Minh-Ánh")).toBe("Minh Ánh");
    expect(sanitizeRecipient(["  Bé   Na ", "khác"])).toBe("Bé Na");
  });

  it("bỏ ký tự có thể dùng để chèn mã", () => {
    expect(sanitizeRecipient('<img src=x onerror="a()">')).not.toMatch(/[<>="]/);
    expect(sanitizeRecipient("\u202E\u0000<>")).toBe("");
    expect(sanitizeRecipient(undefined)).toBe("");
  });

  it("tối đa 50 ký tự", () => {
    expect([...sanitizeRecipient("ạ".repeat(80))]).toHaveLength(50);
  });

  it("link tạo ra đọc ngược lại đúng tên", () => {
    const link = recipientLink("https://a.test/l/abc123", "Minh Anh & Bố");
    expect(sanitizeRecipient(new URL(link).searchParams.get("to"))).toBe("Minh Anh & Bố");
    expect(recipientLink("https://a.test/l/abc123", "  ")).toBe("https://a.test/l/abc123");
  });
});

describe("replyHref", () => {
  it("mở trình soạn cùng dịp, điền sẵn người gửi làm người nhận", () => {
    expect(replyHref("confession", "Minh Anh")).toBe("/editor?template=confession&hoi-am=Minh+Anh");
    expect(replyHref("holiday", "Lan")).toBe("/editor?template=holiday&hoi-am=Lan");
  });

  it("không có tên người gửi: vẫn mở trình soạn, không có tham số tên", () => {
    expect(replyHref("dinner", "  ")).toBe("/editor?template=dinner");
  });

  it("làm sạch tên trước khi đưa vào URL", () => {
    expect(replyHref("confession", "<script>Huy</script>")).toBe("/editor?template=confession&hoi-am=scriptHuyscript");
  });

  it("thiệp cưới không có link hồi âm (khách đã có RSVP)", () => {
    expect(replyHref("wedding", "Minh & Lan")).toBeNull();
  });
});

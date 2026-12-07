import { describe, expect, it } from "vitest";
import { goBackSilently, isOwnBack, watchOwnBacks } from "./own-back";

const history = { back: () => {} };
const pop = (target: EventTarget) => {
  const event = new Event("popstate");
  target.dispatchEvent(event);
  return event;
};

describe("own-back", () => {
  it("bỏ qua popstate do app gọi, nhận lần bấm Quay lại của người dùng", () => {
    const target = new EventTarget();
    watchOwnBacks(target);
    goBackSilently(history);
    expect(isOwnBack(pop(target))).toBe(true);
    expect(isOwnBack(pop(target))).toBe(false);
  });

  it("đóng hộp rồi mở lại: lần Quay lại đầu tiên vẫn đóng hộp (lỗi cờ sót)", () => {
    const target = new EventTarget();
    watchOwnBacks(target);
    // Hộp 1 đóng bằng nút Xong: listener của hộp đã gỡ trước khi popstate tới.
    goBackSilently(history);
    pop(target);
    // Hộp 2 mở, người dùng bấm Quay lại.
    const seen: boolean[] = [];
    target.addEventListener("popstate", (event) => seen.push(isOwnBack(event)));
    pop(target);
    expect(seen).toEqual([false]);
  });

  it("mở lại trước khi popstate của app tới: hộp mới không bị đóng nhầm", () => {
    const target = new EventTarget();
    watchOwnBacks(target);
    goBackSilently(history);
    const seen: boolean[] = [];
    target.addEventListener("popstate", (event) => seen.push(isOwnBack(event)));
    pop(target);
    pop(target);
    expect(seen).toEqual([true, false]);
  });

  it("gắn bộ lọc nhiều lần chỉ đếm một lần", () => {
    const target = new EventTarget();
    watchOwnBacks(target);
    watchOwnBacks(target);
    goBackSilently(history);
    goBackSilently(history);
    expect(isOwnBack(pop(target))).toBe(true);
    expect(isOwnBack(pop(target))).toBe(true);
    expect(isOwnBack(pop(target))).toBe(false);
  });
});

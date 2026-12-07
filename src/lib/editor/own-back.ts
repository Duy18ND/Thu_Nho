/**
 * Phân biệt popstate do chính app gọi history.back() (khi đóng hộp sửa chữ) với nút Quay lại
 * của người dùng. Bộ lọc lắng nghe suốt đời trang, nên kể cả khi không còn hộp nào mở thì lần
 * popstate của app vẫn được tính, không để sót cờ làm lần bấm Quay lại sau bị bỏ qua.
 */
let pending = 0;
let lastOwn: Event | null = null;
const watched = new WeakSet<EventTarget>();

/** Gọi trước khi gắn listener popstate của hộp, để bộ lọc chạy trước. */
export function watchOwnBacks(target: EventTarget = window): void {
  if (watched.has(target)) return;
  watched.add(target);
  target.addEventListener("popstate", (event) => {
    if (pending > 0) {
      pending -= 1;
      lastOwn = event;
    }
  });
}

/** Lùi một bước lịch sử mà không bị coi là người dùng bấm Quay lại. */
export function goBackSilently(history: Pick<History, "back"> = window.history): void {
  pending += 1;
  history.back();
}

export const isOwnBack = (event: Event): boolean => event === lastOwn;

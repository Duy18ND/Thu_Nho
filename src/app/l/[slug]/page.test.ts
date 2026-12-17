import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/server/http";

const mocks = vi.hoisted(() => ({
  getActiveLetter: vi.fn(),
  notFound: vi.fn(() => {
    throw new Error("NEXT_HTTP_ERROR_FALLBACK;404");
  }),
  headers: vi.fn(),
  connection: vi.fn(),
}));

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof import("react")>("react");
  return { ...actual, cache: <T extends (...args: never[]) => unknown>(fn: T) => fn };
});

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children?: ReactNode }) =>
    createElement("a", { href, ...props }, children),
}));
vi.mock("next/navigation", () => ({ notFound: mocks.notFound }));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("next/server", () => ({ connection: mocks.connection }));
vi.mock("@/components/viewer/LetterExperience", () => ({ LetterExperience: () => null }));
vi.mock("@/lib/server/letters", async () => {
  const actual = await vi.importActual<typeof import("@/lib/server/letters")>("@/lib/server/letters");
  return { ...actual, getActiveLetter: mocks.getActiveLetter };
});

import LetterNotFound from "./not-found";
import LetterPage, { generateMetadata } from "./page";

function makeProps(slug: string, searchParams: Record<string, string | string[] | undefined> = {}) {
  return {
    params: Promise.resolve({ slug }),
    searchParams: Promise.resolve(searchParams),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.connection.mockResolvedValue(undefined);
  mocks.headers.mockResolvedValue(new Headers({ "accept-language": "vi-VN,vi;q=0.9" }));
});

describe("/l/[slug] page & not-found", () => {
  it("gọi notFound() khi thư không tồn tại hoặc đã xóa (404)", async () => {
    mocks.getActiveLetter.mockRejectedValue(new ApiError(404, "Không tìm thấy lá thư"));

    await expect(LetterPage(makeProps("deleted123"))).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    expect(mocks.notFound).toHaveBeenCalledTimes(1);
  });

  it("trả metadata không tìm thấy + noindex khi thư không tồn tại (404)", async () => {
    mocks.getActiveLetter.mockRejectedValue(new ApiError(404, "Không tìm thấy lá thư"));
    mocks.headers.mockResolvedValue(new Headers({ "accept-language": "en-US,en;q=0.9" }));

    const meta = await generateMetadata(makeProps("missing123"));
    expect(meta.title).toBe("This letter could not be found");
    expect(meta.robots).toEqual({ index: false, follow: false });
    expect(meta.openGraph).toBeUndefined();
  });

  it("hiển thị thông báo hết hạn theo ngôn ngữ trình duyệt khi thư quá hạn (410) mà không gọi notFound()", async () => {
    mocks.getActiveLetter.mockRejectedValue(new ApiError(410, "Lá thư đã hết hạn lưu trữ"));
    mocks.headers.mockResolvedValue(new Headers({ "accept-language": "ja-JP,ja;q=0.9" }));

    const html = renderToStaticMarkup(await LetterPage(makeProps("expired123")));
    expect(mocks.notFound).not.toHaveBeenCalled();
    expect(html).toContain('lang="ja"');
    expect(html).toContain("この手紙は保存期間が過ぎました");
  });

  it("not-found.tsx hiển thị đúng ngôn ngữ từ Accept-Language", async () => {
    mocks.headers.mockResolvedValue(new Headers({ "accept-language": "ko-KR,ko;q=0.9" }));

    const html = renderToStaticMarkup(await LetterNotFound());
    expect(html).toContain('lang="ko"');
    expect(html).toContain("편지를 찾을 수 없어요");
    expect(html).toContain('href="/"');
  });
});

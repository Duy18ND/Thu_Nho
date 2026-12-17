import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { CuteEnvelope } from "@/components/cute/CuteEnvelope";
import { LetterExperience } from "@/components/viewer/LetterExperience";
import { letterLocale, OG_LOCALES, pickBrowserLocale } from "@/lib/i18n/viewer-locale";
import { VIEWER_STRINGS } from "@/lib/i18n/viewer-strings";
import { sanitizeRecipient } from "@/lib/recipient";
import { ApiError } from "@/lib/server/http";
import { getActiveLetter, toPublicLetter } from "@/lib/server/letters";

type LetterLookup =
  | { ok: true; row: Awaited<ReturnType<typeof getActiveLetter>> }
  | { ok: false; status: number; message: string };

// Metadata và trang cùng cần một lá thư: chỉ đọc database một lần mỗi request.
const loadLetter = cache(async (slug: string): Promise<LetterLookup> => {
  try {
    return { ok: true, row: await getActiveLetter(slug) };
  } catch (error) {
    if (error instanceof ApiError) {
      return { ok: false, status: error.status, message: error.message };
    }
    throw error;
  }
});

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/l/[slug]">): Promise<Metadata> {
  await connection();
  const [{ slug }, query, requestHeaders] = await Promise.all([params, searchParams, headers()]);
  const acceptLanguage = requestHeaders.get("accept-language");
  const recipient = sanitizeRecipient(query.to);
  const lookup = await loadLetter(slug);
  if (!lookup.ok) {
    const locale = pickBrowserLocale(acceptLanguage) ?? "vi";
    const text = VIEWER_STRINGS[locale];
    const title =
      lookup.status === 404
        ? text.letterNotFound
        : lookup.status === 410
          ? text.letterExpired
          : lookup.message;
    return { title, robots: { index: false, follow: false } };
  }
  const { row } = lookup;
  // Ứng dụng chat lấy ảnh xem trước thường không gửi Accept-Language: khi đó theo chữ trong thư.
  const locale = letterLocale(row, acceptLanguage).locale;
  const text = VIEWER_STRINGS[locale];
  // Chỉ lộ tên người gửi, không lộ nội dung để giữ bất ngờ khi mở thư.
  const sender = row.web_config.senderName.trim();
  const title = text.metaTitle(recipient);
  const description = text.metaDescription(sender);
  return {
    title,
    description,
    // openGraph ở trang con thay thế toàn bộ của layout, nên phải khai lại ảnh.
    openGraph: {
      title,
      description,
      locale: OG_LOCALES[locale],
      type: "website",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
    // Thư riêng tư: không đưa lên công cụ tìm kiếm.
    robots: { index: false, follow: false },
  };
}

// Không bọc <Suspense> quanh bước tra thư để notFound() chạy trước khi stream và trả đúng HTTP 404.
export default async function LetterPage({ params, searchParams }: PageProps<"/l/[slug]">) {
  // Hạn của thư phải kiểm tra theo giờ lúc có người mở, không phải lúc build.
  await connection();
  const [{ slug }, query, requestHeaders] = await Promise.all([params, searchParams, headers()]);
  const acceptLanguage = requestHeaders.get("accept-language");
  const lookup = await loadLetter(slug);

  if (!lookup.ok) {
    if (lookup.status === 404) notFound();
    const locale = pickBrowserLocale(acceptLanguage) ?? "vi";
    const text = VIEWER_STRINGS[locale];
    const message = lookup.status === 410 ? text.letterExpired : lookup.message;
    return (
      <main lang={locale} className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
        <CuteEnvelope className="anim-float mb-4" />
        <h1 className="text-xl font-semibold">{message}</h1>
        <Link href="/" className="mt-4 inline-block text-primary underline">
          {text.newLetter}
        </Link>
      </main>
    );
  }

  // toPublicLetter loại owner_id trước khi dữ liệu sang trình duyệt.
  return (
    <LetterExperience
      letter={toPublicLetter(lookup.row)}
      recipient={sanitizeRecipient(query.to)}
      acceptLanguage={acceptLanguage}
    />
  );
}

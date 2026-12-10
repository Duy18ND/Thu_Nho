import { CuteLoader } from "@/components/cute/CuteLoader";
import type { Metadata } from "next";
import Link from "next/link";
import { CuteEnvelope } from "@/components/cute/CuteEnvelope";
import { headers } from "next/headers";
import { connection } from "next/server";
import { cache, Suspense } from "react";
import { LetterExperience } from "@/components/viewer/LetterExperience";
import { letterLocale, OG_LOCALES, pickBrowserLocale } from "@/lib/i18n/viewer-locale";
import { VIEWER_STRINGS } from "@/lib/i18n/viewer-strings";
import { sanitizeRecipient } from "@/lib/recipient";
import { ApiError } from "@/lib/server/http";
import { getActiveLetter, toPublicLetter } from "@/lib/server/letters";

// Metadata và trang cùng cần một lá thư: chỉ đọc database một lần mỗi request.
const loadLetter = cache(getActiveLetter);

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/l/[slug]">): Promise<Metadata> {
  await connection();
  const [{ slug }, query, requestHeaders] = await Promise.all([params, searchParams, headers()]);
  const acceptLanguage = requestHeaders.get("accept-language");
  const recipient = sanitizeRecipient(query.to);
  const row = await loadLetter(slug).catch(() => null);
  // Ứng dụng chat lấy ảnh xem trước thường không gửi Accept-Language: khi đó theo chữ trong thư.
  const locale = row
    ? letterLocale(row, acceptLanguage).locale
    : (pickBrowserLocale(acceptLanguage) ?? "vi");
  const text = VIEWER_STRINGS[locale];
  // Chỉ lộ tên người gửi, không lộ nội dung để giữ bất ngờ khi mở thư.
  const sender = row?.web_config.senderName.trim() ?? "";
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

export default function LetterPage(props: PageProps<"/l/[slug]">) {
  return (
    <Suspense fallback={<CuteLoader label="Đang mở thư..." />}>
      <Letter {...props} />
    </Suspense>
  );
}

async function Letter({ params, searchParams }: PageProps<"/l/[slug]">) {
  // Hạn của thư phải kiểm tra theo giờ lúc có người mở, không phải lúc build.
  await connection();
  const [{ slug }, query, requestHeaders] = await Promise.all([params, searchParams, headers()]);
  const acceptLanguage = requestHeaders.get("accept-language");

  let row;
  try {
    row = await loadLetter(slug);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    const locale = pickBrowserLocale(acceptLanguage) ?? "vi";
    const text = VIEWER_STRINGS[locale];
    const message =
      error.status === 404 ? text.letterNotFound : error.status === 410 ? text.letterExpired : error.message;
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
      letter={toPublicLetter(row)}
      recipient={sanitizeRecipient(query.to)}
      acceptLanguage={acceptLanguage}
    />
  );
}

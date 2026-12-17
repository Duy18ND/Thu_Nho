import Link from "next/link";
import { headers } from "next/headers";
import { CuteEnvelope } from "@/components/cute/CuteEnvelope";
import { pickBrowserLocale } from "@/lib/i18n/viewer-locale";
import { VIEWER_STRINGS } from "@/lib/i18n/viewer-strings";

export default async function LetterNotFound() {
  const requestHeaders = await headers();
  const locale = pickBrowserLocale(requestHeaders.get("accept-language")) ?? "vi";
  const text = VIEWER_STRINGS[locale];

  return (
    <main lang={locale} className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <CuteEnvelope className="anim-float mb-4" />
      <h1 className="text-xl font-semibold">{text.letterNotFound}</h1>
      <Link href="/" className="mt-4 inline-block text-primary underline">
        {text.newLetter}
      </Link>
    </main>
  );
}

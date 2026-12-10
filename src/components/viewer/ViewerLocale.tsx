"use client";

import { createContext, useContext, type ReactNode } from "react";
import { formatViewerDate, VIEWER_STRINGS, type ViewerStrings } from "@/lib/i18n/viewer-strings";
import type { ViewerLocale } from "@/types/letter";

const LocaleContext = createContext<ViewerLocale>("vi");

/** Ngôn ngữ giao diện trang người nhận. Ngoài Provider (trình soạn...) mặc định tiếng Việt. */
export function ViewerLocaleProvider({ locale, children }: { locale: ViewerLocale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export const useViewerLocale = (): ViewerLocale => useContext(LocaleContext);

export const useViewerStrings = (): ViewerStrings => VIEWER_STRINGS[useContext(LocaleContext)];

export function useFormatDate(): (date: Date) => string {
  const locale = useContext(LocaleContext);
  return (date) => formatViewerDate(date, locale);
}

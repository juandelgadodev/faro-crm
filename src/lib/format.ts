import type { Lang } from "./i18n";

const LOCALES: Record<Lang, string> = { es: "es-CO", en: "en-US" };

export function money(value: number, lang: Lang): string {
  return new Intl.NumberFormat(LOCALES[lang], { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function percent(value: number, lang: Lang): string {
  return new Intl.NumberFormat(LOCALES[lang], { style: "percent", maximumFractionDigits: 0 }).format(value);
}

/** Dates are stored as `YYYY-MM-DD`; formatting in UTC avoids off-by-one days. */
export function date(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(LOCALES[lang], { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

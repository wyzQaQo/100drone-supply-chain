import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Article date, formatted in the reader's locale.
 *
 * This was hardcoded to "en-US", so a Russian article carried the byline
 * "November 15, 2025" — the one line of English left on a fully translated
 * page, and a direct contradiction of the page's own lang attribute.
 */
export function formatDate(date: string, locale = "en") {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
// 静态导入多语言消息包，确保 Standalone 与 Cloudflare Edge 构建均可稳定解析
import en from "./messages/en.json";
import de from "./messages/de.json";
import es from "./messages/es.json";
import fr from "./messages/fr.json";
import pt from "./messages/pt.json";
import ar from "./messages/ar.json";
import ru from "./messages/ru.json";

const MESSAGES: Record<string, typeof en> = { en, de, es, fr, pt, ar, ru };

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale;
  }
  const messages = MESSAGES[locale] ?? en;
  return { locale, messages };
});

import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
// Static module-level imports: Cloudflare edge builds cannot resolve runtime
// dynamic imports, so the six message bundles are imported here rather than
// with `import(`./messages/${locale}.json`)`.
import en from "./messages/en.json";
import ru from "./messages/ru.json";
import ar from "./messages/ar.json";
import es from "./messages/es.json";
import fr from "./messages/fr.json";
import pt from "./messages/pt.json";

const MESSAGES: Record<string, typeof en> = { en, ru, ar, es, fr, pt };

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale;
  }
  const messages = MESSAGES[locale] ?? en;
  return { locale, messages };
});

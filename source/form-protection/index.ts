import { initBotId } from "botid/client/core";
import type { FormProtectionOptions } from "@sharadox/form-web-library/form-protection/type";

/**
 * Starts Vercel BotID in the browser for the form submissions to the given paths: a server action posts to the path
 * of the page it runs on, so give each page that has a form (`*` matches anything, `/` included). BotID adds its
 * proof to those requests only; pages themselves stay open to everyone, search engines and AI crawlers included. Call
 * it from the site's `src/instrumentation-client.ts`; the server checks with `isUnwantedBot` (createContactAction does).
 * Off Vercel it does nothing.
 *
 * @example
 * // src/instrumentation-client.ts
 * protectFormSubmissions(["/en", "/pt"]);
 */
export function protectFormSubmissions(
  paths: readonly string[],
  { onVercel = Boolean(process.env.NEXT_PUBLIC_VERCEL_ENV), initialize = initBotId }: FormProtectionOptions = {},
): void {
  if (!onVercel) return;
  initialize({ protect: paths.map((path) => ({ path, method: "POST" })) });
}

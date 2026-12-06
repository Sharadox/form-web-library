import { checkBotId } from "botid/server";
import type { BotIdentificationOptions } from "@sharadox/form-web-library/bot-identification/type";

/**
 * Whether the current request comes from a bot that shouldn't get through, according to Vercel BotID (its free Basic
 * check, never Deep Analysis). Call it on the server, inside the request (a server action or route handler) whose path
 * the page protects with `protectFormSubmissions`. Verified bots get through by default: agents acting for someone,
 * signed by their operators. Off Vercel it says no without asking; a failing check throws, for the caller to refuse.
 *
 * @example
 * if (await isUnwantedBot()) return { status: "failed" };
 */
export async function isUnwantedBot({
  onVercel = process.env.VERCEL === "1",
  allowVerifiedBots = true,
  check = () => checkBotId(),
}: BotIdentificationOptions = {}): Promise<boolean> {
  if (!onVercel) return false;
  const verdict = await check();
  return verdict.isBot && !(allowVerifiedBots && verdict.isVerifiedBot);
}

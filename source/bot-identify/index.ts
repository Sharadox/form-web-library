import { checkBotId } from "botid/server";
import type { BotIdentifyOptions } from "@sharadox/form-web-library/bot-identify/type";

/**
 * Whether the current request comes from a bot that shouldn't get through, according to Vercel BotID (its free Basic
 * check, never Deep Analysis). Call it on the server, inside the request (a server action or route handler) whose path
 * the page protects with `protectForms`. Verified bots get through by default: agents acting for someone,
 * signed by their operators. Off Vercel it says no without asking; a failing check throws, for the caller to refuse.
 *
 * @example
 * if (await isUnwantedBot()) return { status: "failed" };
 */
export async function isUnwantedBot({
  onVercel = process.env.VERCEL === "1",
  allowVerifiedBots = true,
  check = () => checkBotId(),
}: BotIdentifyOptions = {}): Promise<boolean> {
  if (!onVercel) return false;
  const verdict = await check();
  return verdict.isBot && !(allowVerifiedBots && verdict.isVerifiedBot);
}

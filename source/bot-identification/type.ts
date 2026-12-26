/**
 * The old path of `bot-identify/type`, kept while other repositories still import it; it goes once nothing imports
 * it.
 */
import type { BotIdentifyOptions } from "@sharadox/form-web-library/bot-identify/type";

export type { BotVerdict } from "@sharadox/form-web-library/bot-identify/type";

/** @deprecated Use `BotIdentifyOptions` from `@sharadox/form-web-library/bot-identify/type`. */
export type BotIdentificationOptions = BotIdentifyOptions;

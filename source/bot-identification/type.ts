/** What BotID says about a request: botid/server's `checkBotId()` answer, the parts read here. */
export interface BotVerdict {
  isBot: boolean;
  isVerifiedBot: boolean;
}

export interface BotIdentificationOptions {
  /**
   * Whether the code runs on Vercel, where BotID works; `VERCEL` is "1" there. Elsewhere (a local or continuous
   * integration `next start`) there is no BotID to ask, so nothing is called a bot.
   */
  onVercel?: boolean;
  /** Lets verified bots (agents acting for someone, signed by their operators) through; true by default. */
  allowVerifiedBots?: boolean;
  /** Asks BotID about the current request; botid/server's `checkBotId` (Basic, free) by default. */
  check?: () => Promise<BotVerdict>;
}

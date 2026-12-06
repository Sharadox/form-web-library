/** One request BotID's browser script vouches for: botid/client/core's `initBotId` entry. */
export interface ProtectedRequest {
  path: string;
  method: string;
}

export interface FormProtectionOptions {
  /**
   * Whether the page runs on Vercel, which serves BotID's script; `NEXT_PUBLIC_VERCEL_ENV` is set there. Elsewhere
   * the script isn't served and would stop the form's request, so nothing is started.
   */
  onVercel?: boolean;
  /** Starts BotID in the browser; botid/client/core's `initBotId` by default. */
  initialize?: (options: { protect: ProtectedRequest[] }) => void;
}

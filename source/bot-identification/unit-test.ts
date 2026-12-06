import { beforeEach, expect, test, vi } from "vitest";
import { isUnwantedBot } from "@sharadox/form-web-library/bot-identification";

const verdict = (fields: { isBot: boolean; isVerifiedBot?: boolean }) => ({
  isHuman: !fields.isBot,
  isVerifiedBot: false,
  bypassed: false,
  ...fields,
});

beforeEach(() => vi.unstubAllEnvs());

test("a request BotID calls a bot is unwanted, a person's isn't", async () => {
  expect(await isUnwantedBot({ onVercel: true, check: async () => verdict({ isBot: true }) })).toBe(true);
  expect(await isUnwantedBot({ onVercel: true, check: async () => verdict({ isBot: false }) })).toBe(false);
});

test("a verified bot (an agent acting for someone, signed by its operator) gets through unless refused", async () => {
  const check = async () => verdict({ isBot: true, isVerifiedBot: true });
  expect(await isUnwantedBot({ onVercel: true, check })).toBe(false);
  expect(await isUnwantedBot({ onVercel: true, check, allowVerifiedBots: false })).toBe(true);
});

test("off Vercel there is no BotID to ask, so nothing is called a bot", async () => {
  const check = vi.fn(async () => verdict({ isBot: true }));
  expect(await isUnwantedBot({ onVercel: false, check })).toBe(false);
  expect(check).not.toHaveBeenCalled();
});

test("reads whether it runs on Vercel from the environment, and asks BotID itself by default", async () => {
  vi.stubEnv("VERCEL", "");
  expect(await isUnwantedBot()).toBe(false);
  vi.stubEnv("VERCEL", "1");
  const check = vi.fn(async () => verdict({ isBot: true }));
  expect(await isUnwantedBot({ check })).toBe(true);
  vi.stubEnv("NODE_ENV", "development");
  // BotID's own check answers "human" in development.
  expect(await isUnwantedBot()).toBe(false);
});

test("a failing check is passed on, for the caller to refuse the request", async () => {
  const check = async () => {
    throw new Error("no OIDC token");
  };
  await expect(isUnwantedBot({ onVercel: true, check })).rejects.toThrow("no OIDC token");
});

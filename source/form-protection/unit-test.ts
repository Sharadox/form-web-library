import { beforeEach, expect, test, vi } from "vitest";
import { protectFormSubmissions } from "@sharadox/form-web-library/form-protection";

const initialize = vi.fn();
vi.mock("botid/client/core", () => ({ initBotId: (options: unknown) => initialize(options) }));

beforeEach(() => {
  initialize.mockReset();
  vi.unstubAllEnvs();
});

test("protects the form submissions (POST) to each page that has a form", () => {
  protectFormSubmissions(["/en", "/pt", "/*/contact"], { onVercel: true, initialize });
  expect(initialize).toHaveBeenCalledWith({
    protect: [
      { path: "/en", method: "POST" },
      { path: "/pt", method: "POST" },
      { path: "/*/contact", method: "POST" },
    ],
  });
});

test("does nothing off Vercel, where BotID's script isn't served (local and continuous integration builds)", () => {
  protectFormSubmissions(["/en"], { onVercel: false, initialize });
  expect(initialize).not.toHaveBeenCalled();
});

test("knows it is on Vercel from NEXT_PUBLIC_VERCEL_ENV, and starts BotID itself by default", () => {
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "");
  protectFormSubmissions(["/en"]);
  expect(initialize).not.toHaveBeenCalled();
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "preview");
  protectFormSubmissions(["/en"]);
  expect(initialize).toHaveBeenCalledWith({ protect: [{ path: "/en", method: "POST" }] });
});

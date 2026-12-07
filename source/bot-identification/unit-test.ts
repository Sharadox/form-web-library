import { expect, test } from "vitest";
import { isUnwantedBot as alias } from "@sharadox/form-web-library/bot-identification";
import { isUnwantedBot } from "@sharadox/form-web-library/bot-identify";

test("the old bot-identification path still gives bot-identify's isUnwantedBot", () => {
  expect(alias).toBe(isUnwantedBot);
});

import { expect, test } from "vitest";
import { protectFormSubmissions } from "@sharadox/form-web-library/form-protection";
import { protectForms } from "@sharadox/form-web-library/form-protect";

test("the old form-protection path still gives protectForms, as protectFormSubmissions", () => {
  expect(protectFormSubmissions).toBe(protectForms);
});

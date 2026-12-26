import { expect, test } from "vitest";
import * as alias from "@sharadox/form-web-library/contact-action";
import * as contactSend from "@sharadox/form-web-library/contact-send";

test("the old contact-action path still gives contact-send's exports, createContactAction being createContactSend", () => {
  expect(alias.createContactAction).toBe(contactSend.createContactSend);
  expect(alias.ENGLISH_LABELS).toBe(contactSend.ENGLISH_LABELS);
  expect(alias.PORTUGUESE_LABELS).toBe(contactSend.PORTUGUESE_LABELS);
  expect(alias.CONTACT_LABELS).toBe(contactSend.CONTACT_LABELS);
  expect(alias.textIn).toBe(contactSend.textIn);
  expect(alias.plainDesign).toBe(contactSend.plainDesign);
});

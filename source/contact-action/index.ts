/**
 * The old path of `contact-send`, kept while other repositories still import it; it goes once nothing imports it.
 *
 * @example
 * // before: import { createContactAction } from "@sharadox/form-web-library/contact-action";
 * import { createContactSend } from "@sharadox/form-web-library/contact-send";
 */
import { createContactSend } from "@sharadox/form-web-library/contact-send";

export {
  CONTACT_LABELS,
  ENGLISH_LABELS,
  PORTUGUESE_LABELS,
  plainDesign,
  textIn,
} from "@sharadox/form-web-library/contact-send";

/**
 * @deprecated Use `createContactSend` from `@sharadox/form-web-library/contact-send`.
 *
 * @example
 * const send = createContactSend({ to: "contact@sharadox.com", company: "Sharadox" });
 */
export const createContactAction = createContactSend;

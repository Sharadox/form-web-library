/**
 * The old path of `form-protect`, kept while other repositories still import it; it goes once nothing imports it.
 *
 * @example
 * // before: import { protectFormSubmissions } from "@sharadox/form-web-library/form-protection";
 * import { protectForms } from "@sharadox/form-web-library/form-protect";
 */
import { protectForms } from "@sharadox/form-web-library/form-protect";

/**
 * @deprecated Use `protectForms` from `@sharadox/form-web-library/form-protect`.
 *
 * @example
 * protectForms(["/en", "/pt"]);
 */
export const protectFormSubmissions = protectForms;

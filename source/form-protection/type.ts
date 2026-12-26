/**
 * The old path of `form-protect/type`, kept while other repositories still import it; it goes once nothing imports
 * it.
 */
import type { FormProtectOptions } from "@sharadox/form-web-library/form-protect/type";

export type { ProtectedRequest } from "@sharadox/form-web-library/form-protect/type";

/** @deprecated Use `FormProtectOptions` from `@sharadox/form-web-library/form-protect/type`. */
export type FormProtectionOptions = FormProtectOptions;

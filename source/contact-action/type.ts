/**
 * The old path of `contact-send/type`, kept while other repositories still import it; it goes once nothing imports
 * it.
 */
import type { ContactSendOptions } from "@sharadox/form-web-library/contact-send/type";

export type { ContactLabels, ContactState, ContactText, EmailLogo } from "@sharadox/form-web-library/contact-send/type";

/** @deprecated Use `ContactSendOptions` from `@sharadox/form-web-library/contact-send/type`. */
export type ContactActionOptions = ContactSendOptions;

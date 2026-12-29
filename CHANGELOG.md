# Changelog

What changed in each version of `@sharadox/form-web-library`, newest first.

## 0.10.2

icon-web-library moved to ^0.10.0, the range every other Sharadox library uses, so a site installs one copy of it.

## 0.10.1

Uses the newest development builds (web-library 0.12.1-development.75 and the libraries below it), so the Luis Pires Decor sites install one copy of each.

## 0.10.0

Actions named by their verb. Renamed: contact-action → contact-send (createContactAction → createContactSend, ContactActionOptions → ContactSendOptions), form-protection → form-protect (protectFormSubmissions → protectForms, FormProtectionOptions → FormProtectOptions), bot-identification → bot-identify (BotIdentificationOptions → BotIdentifyOptions), parse-contact → contact-parse. The old contact-action, form-protection and bot-identification paths stay as deprecated aliases until nothing imports them.

## 0.9.2

PhoneField names and sorts countries with the language's region (internationalization-web-library's regionalTag): a bare `pt` is pt-PT (`Irão`, not `Irã`), `en` en-US.

## 0.9.1

PhoneField's locale documentation names bare tags (`pt`, `en`).

## 0.9.0

Vercel BotID for contact forms: protectFormSubmissions (form-protection) starts BotID in the browser for the form submissions to the given paths (on Vercel only), isUnwantedBot (bot-identification) asks BotID's free Basic check on the server (verified bots get through), and createContactAction refuses what BotID calls a bot like a failed sending, before rate limits, sending nothing (option isUnwantedBot). The honeypot and fill-time checks stay.

## 0.8.3

Workflows from git-hub-action-library v0.2.2: npm Trusted Publishing only

## 0.8.2

Contact emails can go through Amazon SES without a password (email-web-library 0.7): the sender address then comes from `senderAddress` or `EMAIL_SENDER_ADDRESS` (there is no SMTP user to fall back on), and a missing one is a configuration error, nothing sent.

## 0.8.1

Sharadox libraries are required with caret ranges, so their patches reach every site (email-web-library 0.6.1 among them).

## 0.8.0

- **Breaking:** the contact form sends one email, to both the visitor and the company (`to`), so they share one conversation: replies go to the company (`Reply-To`), so replying the visitor reaches it, and replying to all the company reaches the visitor, never the sending address. The automatic reply and its `acknowledgement` option are gone.
- Its subject is "Contact · Name (Organization) · <conversation identifier>", a UUID version 7 (`identifier`), in the language the visitor used the form in ("Contacto · …").
- It thanks the visitor by name, says the company will answer within a working day and that replying adds to the conversation, lists every detail (name, organization, email, phone, the site's fields, the needs one per line, the message keeping its lines, the conversation identifier), and signs off "Best regards, <Company>." The form page, language, time and IP are no longer shown (the visitor sees the email too).
- Built-in English and Portuguese words (`CONTACT_LABELS`), `labels` by language, choices and fields named in each language. **Breaking:** `ContactLabels` has new words; `site`, `languageNames`, `now`, `formPage` and `LANGUAGE_NAMES` are gone.
- It comes from the company by name (or `senderName`), no longer "<company> Web Application".
- The email uses email-web-library's one layout, the same in every mail app; `darkLogo` is the white logo for dark themes.

## 0.7.1

- BotFields keeps its fill time when the form renders again (0.7.1) (#33)

## 0.7.0

- Form plumbing both sites share: contactProblems, choice requests, BotFields (0.7.0) (#31)

## 0.6.2

- Workflows from the shared source (#27)
- Workflows from the shared source (#28)
- Latest Sharadox libraries: web-library ^0.8.0 (#30)

## 0.6.1

Llms.txt summary names the phone field

## 0.6.0

- Phone field: country flag and calling code, digits only (0.6.0) (#23)

## 0.5.1

README's example passes a real EmailDesign

## 0.5.0

CreateContactAction takes `design` (email-web-library ^0.4.0 EmailDesign; plainDesign(company) by default) instead of `theme`, and lays out both emails with emailLayout; the notice has a button to answer the visitor (labels.reply "Reply to" + first name, or labels.call "Call" when only a phone was left); an acknowledgement may carry a `button`; with a design signature, the reply leaves out its line to the site; contact-email (brandedEmailHtml) is removed: use email-web-library's emailLayout

## 0.4.1

- Read-only paragraphs (0.4.1) (#17)

## 0.4.0

- Form emails from contact@web.<domain> (#13)
- Branded contact emails and an automatic reply (0.4.0) (#15)

## 0.3.0

- Required choices, message length and a daily sending cap (0.3.0) (#11)

## 0.2.2

- Shared separator · (0.2.2) (#9)

## 0.2.1

- Browser-safe email and phone checks (0.2.1) (#7)

## 0.2.0

- Security policy; shared actions 0.1.6 (third-party actions pinned) (#3)
- Reach visitors by email or phone, extra fields and email labels (0.2.0) (#5)

## 0.1.1

- American English; engines follows the Node.js LTS (#1)

## 0.1.0

- Start form-web-library (0.1.0)

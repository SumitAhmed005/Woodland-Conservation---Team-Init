/**
 * ================================================================================
 * File: contactValidation.js
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Cleans and checks what visitors type into the contact form, so the
 * form never accepts empty, oversized or script-like input.
 * ================================================================================
 */

export const LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  messageMin: 10,
  messageMax: 1000,
};

export const CONTACT_REASONS = [
  "volunteering",
  "natural-burial",
  "shop",
  "visit",
  "general",
  "other",
];

// Wait between two messages from the same browser (stops repeated sending)
export const SEND_COOLDOWN_MS = 60 * 1000;

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-zA-Z]{2,}$/;
// Letters from any language, spaces, apostrophes, hyphens and periods
const NAME_PATTERN = /^[\p{L}\p{M}' .-]+$/u;

/**
 * Remove invisible control characters and angle brackets, collapse extra spaces.
 * Angle brackets are removed so nothing typed can ever be read as HTML or a script.
 */
export function cleanText(value, { multiline = false } = {}) {
  let text = String(value ?? "")
    // eslint-disable-next-line no-control-regex
    .replace(multiline ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "");
  text = multiline
    ? text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n")
    : text.replace(/\s+/g, " ");
  return text.trim();
}

/** Clean every field of the form */
export function cleanContactForm(form) {
  return {
    name: cleanText(form.name),
    email: cleanText(form.email).toLowerCase(),
    reason: CONTACT_REASONS.includes(form.reason) ? form.reason : "",
    message: cleanText(form.message, { multiline: true }),
  };
}

/**
 * Check a cleaned form.
 * @returns {Object} error keys by field, e.g. { email: "emailInvalid" }; empty when valid
 */
export function validateContactForm(form) {
  const errors = {};
  if (!form.name) errors.name = "nameRequired";
  else if (form.name.length < LIMITS.nameMin || form.name.length > LIMITS.nameMax)
    errors.name = "nameLength";
  else if (!NAME_PATTERN.test(form.name)) errors.name = "nameInvalid";

  if (!form.email) errors.email = "emailRequired";
  else if (form.email.length > LIMITS.emailMax || !EMAIL_PATTERN.test(form.email))
    errors.email = "emailInvalid";

  if (!form.reason) errors.reason = "reasonRequired";

  if (!form.message) errors.message = "messageRequired";
  else if (form.message.length < LIMITS.messageMin) errors.message = "messageShort";
  else if (form.message.length > LIMITS.messageMax) errors.message = "messageLong";

  return errors;
}

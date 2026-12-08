/**
 * ================================================================================
 * File: Contact.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Form validation and input cleaning (security),
 *   spam protection, inline error and success messages
 * Description: Contact page with form, address information, and social media links.
 * Includes prerecorded audio narration for accessibility.
 * ================================================================================
 */

import React, { useRef, useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Footer from "../layout/Footer";
import { useLanguage } from "../locales/LanguageContext";
import NarrationButton from "../components/NarrationButton";
import {
  LIMITS,
  SEND_COOLDOWN_MS,
  cleanContactForm,
  validateContactForm,
} from "../utils/contactValidation";

const EMPTY_FORM = { name: "", email: "", reason: "", message: "" };
const LAST_SENT_KEY = "contact-last-sent";

// ============================================================================
// Contact Component
// ============================================================================

/**
 * Contact Component - Contact form and information page
 * @returns {JSX.Element}
 */
const Contact = () => {
  const { t } = useLanguage();
  // ============================================================================
  // State Management
  // ============================================================================

  // What the visitor has typed
  const [form, setForm] = useState(EMPTY_FORM);
  // Error message keys by field, shown under each field
  const [errors, setErrors] = useState({});
  // "sent", "tooSoon" or null
  const [status, setStatus] = useState(null);
  // Hidden field that people never see; bots that fill it in are ignored
  const honeypotRef = useRef(null);

  const update = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bot filled the hidden field: pretend it worked and do nothing
    if (honeypotRef.current?.value) {
      setStatus("sent");
      setForm(EMPTY_FORM);
      return;
    }
    const cleaned = cleanContactForm(form);
    const found = validateContactForm(cleaned);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus(null);
      const first = ["name", "email", "reason", "message"].find((f) => found[f]);
      document.getElementById(first)?.focus();
      return;
    }
    // One message per minute from the same browser
    let lastSent = 0;
    try {
      lastSent = Number(window.localStorage.getItem(LAST_SENT_KEY)) || 0;
    } catch {
      /* storage blocked */
    }
    if (Date.now() - lastSent < SEND_COOLDOWN_MS) {
      setStatus("tooSoon");
      return;
    }
    try {
      window.localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
    } catch {
      /* storage blocked */
    }
    // The site has no mail server yet; the cleaned message would be sent here
    setStatus("sent");
    setForm(EMPTY_FORM);
  };

  const fieldClass = (field) =>
    `w-full rounded-2xl border bg-white/80 px-4 py-3 text-sm shadow-inner shadow-slate-900/5 focus:outline-none focus:ring-2 focus:ring-sky-300 dark:bg-slate-900/70 ${
      errors[field]
        ? "border-amber-600 dark:border-amber-400"
        : "border-white/60 focus:border-sky-600 dark:border-slate-700/60"
    }`;

  const errorText = (field) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" data-testid={`${field}-error`} className="text-sm text-amber-800 dark:text-amber-300">
        {t(`contact.errors.${errors[field]}`)}
      </p>
    ) : null;

  // Reusable glass morphism styling
  const glassPanel =
    "rounded-3xl border border-white/40 bg-white/60 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/55";

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <div className="flex flex-col gap-8 text-slate-800 dark:text-slate-100">
      <header className={`${glassPanel} flex flex-col gap-5 md:flex-row md:items-center md:justify-between`}>
        <div>
          <h1 className="text-2xl font-semibold md:text-3xl">{t("contact.title")}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            {t("contact.intro")}
          </p>

          {/* AUDIO BUTTONS */}
          <div className="space-y-2 mt-4">
            <div className="flex gap-3">
              <NarrationButton filename="contact-intro.mp3" />
            </div>
          </div>
        </div>
      </header>

      <section className={`${glassPanel} p-6`}>
        <form className="space-y-6" onSubmit={handleSubmit} noValidate data-testid="contact-form">
          {/* Hidden from people; only bots fill it in */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", height: 0, overflow: "hidden" }}>
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" ref={honeypotRef} />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                label: t("contact.form.name"),
                id: "name",
                type: "text",
                placeholder: t("contact.form.namePlaceholder"),
                maxLength: LIMITS.nameMax,
                autoComplete: "name",
              },
              {
                label: t("contact.form.email"),
                id: "email",
                type: "email",
                placeholder: t("contact.form.emailPlaceholder"),
                maxLength: LIMITS.emailMax,
                autoComplete: "email",
              },
            ].map(({ label, id, type, placeholder, maxLength, autoComplete }) => (
              <div key={id} className="space-y-2">
                <label
                  htmlFor={id}
                  className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300"
                >
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  placeholder={placeholder}
                  maxLength={maxLength}
                  autoComplete={autoComplete}
                  value={form[id]}
                  onChange={update(id)}
                  required
                  aria-invalid={errors[id] ? "true" : "false"}
                  aria-describedby={errors[id] ? `${id}-error` : undefined}
                  className={fieldClass(id)}
                />
                {errorText(id)}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="reason"
              className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300"
            >
              {t("contact.form.reason")}
            </label>
            <select
              id="reason"
              name="reason"
              value={form.reason}
              onChange={update("reason")}
              required
              aria-invalid={errors.reason ? "true" : "false"}
              aria-describedby={errors.reason ? "reason-error" : undefined}
              className={fieldClass("reason")}
            >
              <option value="">{t("contact.reasons.reasonPlaceholder")}</option>
              <option value="volunteering">{t("contact.reasons.volunteering")}</option>
              <option value="natural-burial">{t("contact.reasons.naturalBurial")}</option>
              <option value="shop">{t("contact.reasons.shop")}</option>
              <option value="visit">{t("contact.reasons.visit")}</option>
              <option value="general">{t("contact.reasons.general")}</option>
              <option value="other">{t("contact.reasons.other")}</option>
            </select>
            {errorText("reason")}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="message"
              className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300"
            >
              {t("contact.form.message")}
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder={t("contact.form.messagePlaceholder")}
              maxLength={LIMITS.messageMax}
              value={form.message}
              onChange={update("message")}
              required
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "message-error" : "message-count"}
              className={fieldClass("message")}
            />
            <div className="flex items-start justify-between gap-4">
              {errorText("message") || <span />}
              <span id="message-count" className="shrink-0 text-xs text-slate-500 dark:text-slate-300">
                {form.message.length} / {LIMITS.messageMax}
              </span>
            </div>
          </div>

          <button
            type="submit"
            data-testid="contact-send"
            className="w-full rounded-full border border-emerald-500 bg-emerald-500/90 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-500"
          >
            {t("contact.form.send")}
          </button>

          {status && (
            <p role="status" data-testid="contact-status" className="text-center text-sm">
              {status === "sent" ? t("contact.form.thanks") : t("contact.errors.tooSoon")}
            </p>
          )}
        </form>
      </section>

      <section className={`${glassPanel} grid gap-6 p-6 md:grid-cols-2`}>
        <div>
          <h2 className="text-2xl font-semibold">{t("contact.directTitle")}</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-3">
              <FaPhone className="text-emerald-500" />
              <span>+1 (123) 456-7890</span>
            </div>
            <div className="flex items-center gap-3">
              <FaEnvelope className="text-emerald-500" />
              <span>info@woodlandconservation.ca</span>
            </div>
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-emerald-500" />
              <span>Halifax, Nova Scotia</span>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">{t("contact.followTitle")}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {t("contact.followBody")}
          </p>

          <div className="mt-4 flex gap-4">
            {[
              { icon: <FaFacebook />, href: "https://facebook.com", label: "Facebook" },
              { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
              { icon: <FaXTwitter />, href: "https://twitter.com", label: "X" },
            ].map(({ icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/50 bg-white/70 text-emerald-600 shadow-inner shadow-slate-900/5 transition hover:bg-white dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-emerald-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
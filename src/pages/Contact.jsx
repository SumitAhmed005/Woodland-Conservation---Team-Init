/**
 * ================================================================================
 * File: Contact.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Description: Contact page with form, address information, and social media links.
 * Includes prerecorded audio narration for accessibility.
 * ================================================================================
 */

import React, { useState } from "react";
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

  // Selected contact reason from dropdown
  const [contactReason, setContactReason] = useState("");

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
        <form className="space-y-6">

          <NarrationButton filename="contact-form.mp3" />

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                label: t("contact.form.name"),
                id: "name",
                type: "text",
                placeholder: t("contact.form.namePlaceholder"),
              },
              {
                label: t("contact.form.email"),
                id: "email",
                type: "email",
                placeholder: t("contact.form.emailPlaceholder"),
              },
            ].map(({ label, id, type, placeholder }) => (
              <div key={id} className="space-y-2">
                <label
                  htmlFor={id}
                  className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300"
                >
                  {label}
                </label>
                <input
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  className="w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm shadow-inner shadow-slate-900/5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-300 dark:border-slate-700/60 dark:bg-slate-900/70"
                />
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
              value={contactReason}
              onChange={(e) => setContactReason(e.target.value)}
              className="w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm shadow-inner shadow-slate-900/5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-300 dark:border-slate-700/60 dark:bg-slate-900/70"
            >
              <option value="">{t("contact.reasons.reasonPlaceholder")}</option>
              <option value="volunteering">{t("contact.reasons.volunteering")}</option>
              <option value="natural-burial">{t("contact.reasons.naturalBurial")}</option>
              <option value="shop">{t("contact.reasons.shop")}</option>
              <option value="visit">{t("contact.reasons.visit")}</option>
              <option value="general">{t("contact.reasons.general")}</option>
              <option value="other">{t("contact.reasons.other")}</option>
            </select>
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
              rows="5"
              placeholder={t("contact.form.messagePlaceholder")}
              className="w-full rounded-2xl border border-white/60 bg-white/80 px-4 py-3 text-sm shadow-inner shadow-slate-900/5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-300 dark:border-slate-700/60 dark:bg-slate-900/70"
            />
          </div>

          <button
            type="button"
            className="w-full rounded-full border border-emerald-500 bg-emerald-500/90 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-500"
            onClick={(e) => {
              e.preventDefault();
              alert(t("contact.form.thanks"));
            }}
          >
            {t("contact.form.send")}
          </button>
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

          <div className="mt-4">
            <NarrationButton filename="contact-direct.mp3" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">{t("contact.followTitle")}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {t("contact.followBody")}
          </p>

          <div className="mt-4">
            <NarrationButton filename="contact-social.mp3" />
          </div>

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
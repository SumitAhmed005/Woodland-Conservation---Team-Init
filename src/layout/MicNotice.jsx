/**
 * File: MicNotice.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Shows a notice when Mi'kmaq is selected, since those
 * translations aren't ready yet and the site falls back to English.
 */

import React from "react";
import { useLanguage } from "../locales/LanguageContext";

export default function MicNotice() {
  const { lang, setLang, t } = useLanguage();
  if (lang !== "mic") return null;

  return (
    <div
      role="status"
      data-testid="mic-notice"
      className="mx-4 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-slate-800 sm:mx-6 lg:mx-12 dark:border-amber-500/50 dark:bg-slate-900/70 dark:text-amber-100"
    >
      <p>
        {t("micNotice.text")}{" "}
        <button
          type="button"
          onClick={() => setLang("en")}
          className="underline underline-offset-2"
        >
          {t("micNotice.switch")}
        </button>
      </p>
    </div>
  );
}

/**
 * ================================================================================
 * File: NotFound.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Shown when someone opens an address that isn't part of the site
 * (for example a mistyped link), with a way back to the home page.
 * ================================================================================
 */

import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../locales/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-start gap-4 py-8" data-testid="not-found">
      <h1 className="text-3xl">{t("notFound.title")}</h1>
      <p className="max-w-xl">{t("notFound.body")}</p>
      <Link
        to="/"
        className="rounded-full bg-sky-700 px-5 py-2 text-white shadow-sm hover:bg-sky-800"
      >
        {t("notFound.home")}
      </Link>
    </div>
  );
}

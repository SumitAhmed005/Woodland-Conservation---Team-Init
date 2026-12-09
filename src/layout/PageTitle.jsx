/**
 * ================================================================================
 * File: PageTitle.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Gives every page its own browser tab title in the current language
 * (helps screen readers, bookmarks, search engines and AI tools), and moves to the
 * top of the page when the visitor opens a new page.
 * ================================================================================
 */

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../locales/LanguageContext";

const PAGE_KEYS = {
  "/": "nav.home",
  "/about": "nav.about",
  "/sitemap": "nav.map",
  "/ecology": "nav.ecology",
  "/gallery": "nav.gallery",
  "/natural-burial": "nav.naturalBurial",
  "/shop": "nav.shop",
  "/contact": "nav.contact",
};

export default function PageTitle() {
  const { pathname } = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    const site = t("nav.siteName");
    const key = PAGE_KEYS[pathname];
    if (pathname === "/") document.title = site;
    else document.title = `${key ? t(key) : t("notFound.title")} | ${site}`;
  }, [pathname, lang, t]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

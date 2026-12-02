/**
 * ================================================================================
 * File: Homepage.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Description: Landing page component displaying hero section, core features,
 * and trail information with integrated prerecorded audio narration.
 * ================================================================================
 */

import { useLanguage } from "../locales/LanguageContext";
import React from "react";
import bannerImage from "../assets/homepage-banner.jpg";
import { Link } from "react-router-dom";
import { FaTree, FaCamera, FaMapMarkedAlt } from "react-icons/fa";
import { BsArrowRightCircle, BsArrowUpRight } from "react-icons/bs";
import Footer from "../layout/Footer";
import NarrationButton from "../components/NarrationButton";
import ImageAudioButton from "../components/ImageAudioButton";

// ============================================================================
// Constants & Configuration
// ============================================================================

// Reusable glass morphism styling for consistent panel appearance
const glassPanel =
  "rounded-[28px] border border-white/40 bg-white/40 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300 dark:border-slate-500/40 dark:bg-slate-900/40 dark:shadow-black/25";

// Core feature tiles - title/body/button text live in home.tiles.<id> in the locale files
const coreTiles = [
  {
    icon: <FaTree className="text-emerald-500 text-3xl" />,
    id: "explore",
    to: "/sitemap",
  },
  {
    icon: <FaCamera className="text-amber-500 text-3xl" />,
    id: "photos",
    to: "/gallery",
  },
  {
    icon: <FaTree className="text-sky-500 text-3xl" />,
    id: "education",
    to: "/ecology",
  },
];

// ============================================================================
// Homepage Component
// ============================================================================

/**
 * Homepage Component - Main landing page with hero section and feature tiles
 * @returns {JSX.Element}
 */
const Homepage = () => {
  const { t } = useLanguage();

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <div className="flex flex-col gap-8 text-slate-800 dark:text-slate-100">
      <header className={`${glassPanel} flex flex-col gap-5 md:flex-row md:items-center md:justify-between`}>
        <div className="flex-1 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">
            {t("home.eyebrow")}
          </p>
         <h1 className="text-2xl font-semibold md:text-3xl">
         {t("home.title")}
         </h1>
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-300">
            {t("home.intro")}
          </p>

          {/* Audio narration for the hero section */}
          <div className="space-y-2 pt-1">
            <NarrationButton filename="home-intro.mp3" />
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <Link
              to="/sitemap"
              className="flex items-center gap-2 rounded-full border border-white/40 bg-white/40 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/60 dark:border-slate-500/40 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/55"
            >
              {t("home.links.trailMap")}
              <FaMapMarkedAlt />
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-2 rounded-full border border-white/40 bg-white/40 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/60 dark:border-slate-500/40 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/55"
            >
              {t("home.links.about")}
              <BsArrowUpRight />
            </Link>
            <Link
              to="/ecology"
              className="flex items-center gap-2 rounded-full border border-white/40 bg-white/40 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/60 dark:border-slate-500/40 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/55"
            >
              {t("home.links.ecology")}
              <BsArrowUpRight />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 rounded-full border border-white/40 bg-white/40 px-5 py-2 text-xs font-semibold text-slate-700 shadow-md shadow-slate-900/10 transition hover:bg-white/60 dark:border-slate-500/40 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/55"
            >
              {t("home.links.contact")}
              <BsArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4 md:flex-col">
          <figure className="mt-4 w-full overflow-hidden rounded-2xl border border-white/40 shadow-inner shadow-slate-900/10 dark:border-slate-700/60 md:mt-0 md:w-60 lg:w-72">
            <img src={bannerImage} alt="Trail canopy" className="h-full w-full object-cover" />
              <div className="relative">
              <div className="absolute bottom-3 right-3 z-20">
              <ImageAudioButton id="home-banner" />
              </div>
              </div>
          </figure>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {coreTiles.map(({ id, icon, to }) => (
          <article key={id} className={`${glassPanel} flex flex-col gap-4`}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-white/40 shadow-inner shadow-slate-900/5 dark:border-slate-500/40 dark:bg-slate-900/40">
              {icon}
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{t(`home.tiles.${id}.title`)}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t(`home.tiles.${id}.body`)}</p>
            </div>

            <NarrationButton filename={`home-${id}.mp3`} />

            <Link
              to={to}
              className="mt-auto inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:underline dark:text-slate-200"
            >
              {t(`home.tiles.${id}.cta`)}
              <BsArrowRightCircle />
            </Link>
          </article>
        ))}
      </section>

      <section className={`${glassPanel} grid gap-4 md:grid-cols-4`}>
        {["trail", "stops", "birch", "volunteers"].map((id) => (
          <div
            key={id}
            className="rounded-2xl border border-white/40 bg-white/40 p-4 text-center shadow-inner shadow-slate-900/5 backdrop-blur-2xl dark:border-slate-500/40 dark:bg-slate-900/40"
          >
            <p className="text-xl font-semibold text-emerald-600 dark:text-emerald-300">{t(`home.stats.${id}.value`)}</p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{t(`home.stats.${id}.label`)}</p>

            <div className="mt-3">
              <NarrationButton filename={`home-${id}.mp3`} />
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default Homepage;
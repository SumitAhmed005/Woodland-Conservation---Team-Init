/**
 * ================================================================================
 * File: Shop.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Description: Shop page displaying seasonal produce and handmade products from
 * the conservation area with prerecorded audio narration for accessibility.
 * ================================================================================
 */

import React from "react";
import { FaApple, FaLeaf } from "react-icons/fa";
import { FaJar } from "react-icons/fa6";
import Footer from "../layout/Footer";
import { useLanguage } from "../locales/LanguageContext";
import NarrationButton from "../components/NarrationButton";
import appleTreesImage from "../assets/ecologyimages/Appletrees.jpg";
import pinCherryImage from "../assets/ecologyimages/Pin Cherry.jpg";
import jamsImage from "../assets/Shop/Jams.jpg";
import wildPearTreeImage from "../assets/ecologyimages/wild pear tree.jpg";
import ImageAudioButton from "../components/ImageAudioButton";

// ============================================================================
// Constants & Configuration
// ============================================================================

// Reusable glass morphism styling
const glassPanel =
  "rounded-3xl border border-white/40 bg-white/60 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/55";

// Shop items - title, description, price and season text live in shop.items.<id> in the translation files
const shopItems = [
  {
    id: "apple-picking",
    icon: <FaApple className="text-emerald-500 text-3xl" />,
    image: appleTreesImage,
    audioId: "flora-appletrees",
  },
  {
    id: "berry-picking",
    icon: <FaLeaf className="text-emerald-500 text-3xl" />,
    image: pinCherryImage,
    audioId: "flora-pinecherry",
  },
  {
    id: "pear-picking",
    icon: <FaApple className="text-emerald-500 text-3xl" />,
    image: wildPearTreeImage,
    audioId: "flora-wildpear",
  },
  {
    id: "homemade-jam",
    icon: <FaJar className="text-emerald-500 text-3xl" />,
    image: jamsImage,
    audioId: "shop-jam",
  },
];

// ============================================================================
// Shop Component
// ============================================================================

/**
 * Shop Component - Display seasonal produce and products
 * @returns {JSX.Element}
 */
export default function Shop() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-8 text-slate-800 dark:text-slate-100">
      {/* HEADER WITH AUDIO */}
      <header
        className={`${glassPanel} flex flex-col gap-5 md:flex-row md:items-center md:justify-between`}
      >
        <div className="space-y-2 pt-1">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">{t("shop.title")}</h1>

            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {t("shop.intro")}
            </p>

            {/* AUDIO BUTTONS */}
            <div className="flex gap-3 mt-4">
              <NarrationButton filename="shop-intro.mp3" />
            </div>
          </div>
        </div>
      </header>

      {/* SHOP GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {shopItems.map((item) => (
          <article key={item.id} className={`${glassPanel} flex flex-col gap-4`}>
            <div className="relative w-full h-48 rounded-xl overflow-hidden">
              <img
                src={item.image}
                alt={t(`shop.items.${item.id}.title`)}
                className="w-full h-full object-cover"
              />
              {item.audioId && (
                <div className="absolute bottom-3 right-3 z-20">
                  <ImageAudioButton id={item.audioId} />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{t(`shop.items.${item.id}.title`)}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t(`shop.items.${item.id}.description`)}
              </p>
            </div>

            <div className="mt-auto space-y-2 pt-2 border-t border-white/40 dark:border-slate-700/60">
              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">
                {t(`shop.items.${item.id}.price`)}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t(`shop.items.${item.id}.season`)}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* INFO SECTION */}
      <section className={`${glassPanel}`}>
        <h2 className="text-2xl font-semibold mb-4">{t("shop.aboutTitle")}</h2>
        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
          <p>
            {t("shop.aboutBody1")}
          </p>
          <p>
            {t("shop.aboutBody2")}
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
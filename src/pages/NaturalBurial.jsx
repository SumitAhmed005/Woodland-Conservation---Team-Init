/**
 * ================================================================================
 * File: NaturalBurial.jsx
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Connected all text to translations
 * Modified by: Jazrel Bueno (Team Init) 2026 Fall - Integrated prerecorded narration
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Replaced the broken placeholder-image service with a local photo
 * Description: Natural burial information page displaying benefits, process,
 * and environmental impact with prerecorded audio narration for accessibility.
 * ================================================================================
 */

import React from "react";
import {
  FaLeaf,
  FaTree,
  FaFeatherAlt,
  FaCloudSun,
  FaHandsHelping,
  FaPeace,
} from "react-icons/fa";
import Footer from "../layout/Footer";
import { useLanguage } from "../locales/LanguageContext";
import NarrationButton from "../components/NarrationButton";
import ImageAudioButton from "../components/ImageAudioButton";

// ============================================================================
// Constants
// ============================================================================

// Reusable glass morphism styling
const glassPanel =
  "rounded-3xl border border-white/40 bg-white/60 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/60 dark:bg-slate-900/55";

// ============================================================================
// NaturalBurial Component
// ============================================================================

/**
 * NaturalBurial Component - Information about natural burial practices
 * @returns {JSX.Element}
 */
export default function NaturalBurial() {
  const { t } = useLanguage();

  // ============================================================================
  // Data Configuration
  // ============================================================================

  // Information cards displayed on page
  const cards = [
    {
      title: t("burial.cards.nature.title"),
      icon: <FaLeaf className="text-emerald-500 text-3xl" />,
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
      description:
        "Natural burial does not use harmful chemicals. Wood, cloth, and other soft materials are used instead of metal and plastic. The body and the coffin slowly go back into the soil. This feeds the ground in a safe way. Plants, trees, and tiny life in the earth can grow strong here.",
      extraNote:
        "This is about caring for the land, not only for today, but for many years after.",
      audioId: "burial-helpingnature",
    },
    {
      title: t("burial.cards.forest.title"),
      icon: <FaTree className="text-emerald-500 text-3xl" />,
      img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&h=600&fit=crop",
      description:
        "This woodland near St. Margaret's Bay has tall trees, moss, and quiet trails. The natural burial area is part of this place, not separate from it. When people are laid to rest here, the forest is not damaged. Instead, the trees and plants are protected.",
      extraNote:
        "The site is meant to stay wild, not turn into roads and stone walls.",
      audioId: "burial-forest",
    },
    {
      title: t("burial.cards.peaceful.title"),
      icon: <FaFeatherAlt className="text-emerald-500 text-3xl" />,
      img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
      description:
        "Some people want a resting place that feels warm, soft, and close to nature. Natural burial does not feel like cement and metal. It feels like sunlight through trees, like wind in the leaves, like being part of the land again.",
      extraNote:
        "It is quiet. It is respectful. It is kind to the Earth and kind to people.",
      audioId: "burial-restingplace",
    },
  ];

  const benefits = [
    {
      title: t("burial.benefits.earth.title"),
      icon: <FaCloudSun className="text-emerald-500 text-3xl" />,
      text: t("burial.benefits.earth.text"),
    },
    {
      title: t("burial.benefits.simple.title"),
      icon: <FaPeace className="text-emerald-500 text-3xl" />,
      text: t("burial.benefits.simple.text"),
    },
    {
      title: t("burial.benefits.community.title"),
      icon: <FaHandsHelping className="text-emerald-500 text-3xl" />,
      text: t("burial.benefits.community.text"),
    },
  ];

  return (
    <div className="flex flex-col gap-8 text-slate-800 dark:text-slate-100">
      {/* HEADER SECTION */}
      <header
        className={`${glassPanel} flex flex-col gap-5 md:flex-row md:items-center md:justify-between`}
      >
        <div className="space-y-2 pt-1">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">
              {t("burial.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {t("burial.intro")}
            </p>

          {/* AUDIO BUTTONS */}
          <div className="flex gap-3 mt-4">
            <NarrationButton filename="burial-intro.mp3" />
          </div>
          </div>
        </div>
      </header>

      {/* IMAGE CARDS SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, idx) => (
          <article key={idx} className={`${glassPanel} flex flex-col gap-4`}>
            <div className="relative w-full h-48 rounded-xl overflow-hidden">
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Photo couldn't load: use a woodland photo from this site instead
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/trees/yellow-birch.jpg";
                }}
              />
              <div className="absolute bottom-3 right-3 z-20">
                <ImageAudioButton id={card.audioId} />
              </div>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/50 bg-white/70 shadow-inner shadow-slate-900/10 dark:border-slate-600/60 dark:bg-slate-900/60">
              {card.icon}
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{card.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {card.description.trim()}
              </p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-auto">
              {card.extraNote}
            </p>
          </article>
        ))}
      </section>

      {/* BENEFITS SECTION */}
      <section className={`${glassPanel}`}>
        <h2 className="text-2xl font-semibold mb-6">
          {t("burial.whyTitle")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="text-center flex flex-col items-center px-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/50 bg-white/70 shadow-inner shadow-slate-900/10 dark:border-slate-600/60 dark:bg-slate-900/60 mb-3">
                {b.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">
                {b.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {b.text}
              </p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-8">
          {t("burial.closing")}
        </p>
      </section>

      <Footer />
    </div>
  );
}
/**
 * ================================================================================
 * File: TreeCard.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: The card that pops up when a visitor reaches a Talking Tree (by GPS,
 * QR code, or tapping its marker). Shows the tree's photo, name and story, with
 * Play/Stop for the recorded story in the current language.
 * ================================================================================
 */

import React from "react";
import { IoClose, IoCheckmarkCircle } from "react-icons/io5";
import { useLanguage } from "../locales/LanguageContext";
import NarrationButton from "../components/NarrationButton";

export default function TreeCard({ tree, stamped, onClose, onListened }) {
  const { t } = useLanguage();
  if (!tree) return null;

  const key = (field) => `talkingTrees.trees.${tree.id}.${field}`;

  return (
    <div
      data-testid="tree-card"
      role="dialog"
      aria-label={t(key("name"))}
      className="pointer-events-auto relative w-[min(92vw,26rem)] overflow-hidden rounded-3xl border border-white/50 bg-white/95 text-slate-900 shadow-2xl shadow-slate-900/30 backdrop-blur-xl dark:border-slate-500/40 dark:bg-slate-900/95 dark:text-slate-100"
    >
      <button
        type="button"
        onClick={onClose}
        data-testid="tree-card-close"
        aria-label={t("talkingTrees.close")}
        className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-1.5 text-[#1e293b] shadow"
      >
        <IoClose size={18} aria-hidden="true" />
      </button>

      <img
        src={tree.photo}
        alt={t(key("name"))}
        className="h-28 w-full object-cover sm:h-32"
      />

      <div className="flex max-h-[34vh] flex-col gap-2 overflow-y-auto p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">
          {t("talkingTrees.eyebrow")}
        </p>
        <h2 className="text-xl" data-testid="tree-card-name">
          {t(key("name"))}
        </h2>
        <p className="text-sm italic opacity-80">{t(key("latin"))}</p>

        {stamped && (
          <p
            data-testid="tree-card-stamp"
            className="flex items-center gap-1.5 text-sm text-sky-700 dark:text-sky-300"
          >
            <IoCheckmarkCircle aria-hidden="true" /> {t("talkingTrees.stampEarned")}
          </p>
        )}

        {/* Listening to the whole story also earns the stamp */}
        <NarrationButton filename={tree.audio} onEnded={onListened} />

        <p className="text-base leading-relaxed" data-testid="tree-card-story">
          {t(key("story"))}
        </p>
      </div>
    </div>
  );
}

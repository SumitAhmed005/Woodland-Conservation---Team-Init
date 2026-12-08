/**
 * ================================================================================
 * File: StampsPanel.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: The Talking Trees game. One stamp per tree; a stamp fills in when the
 * visitor reaches that tree (by GPS or by scanning its QR code).
 * ================================================================================
 */

import React from "react";
import { useLanguage } from "../locales/LanguageContext";

export default function StampsPanel({ trees, hasStamp, count, allFound, onSelect, onReset, compact = false }) {
  const { t } = useLanguage();

  return (
    <div
      data-testid="stamps-panel"
      className={`pointer-events-auto rounded-3xl ${compact ? "w-[min(92vw,20rem)]" : "w-[min(92vw,26rem)]"} border border-white/50 bg-white/90 p-3 text-slate-900 shadow-xl shadow-slate-900/20 backdrop-blur-xl dark:border-slate-500/40 dark:bg-slate-900/90 dark:text-slate-100`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm" data-testid="stamps-count">
          {allFound
            ? t("talkingTrees.allFound")
            : `${t("talkingTrees.stamps")}: ${count} / ${trees.length}`}
        </p>
        {count > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs underline underline-offset-2 opacity-80"
          >
            {t("talkingTrees.reset")}
          </button>
        )}
      </div>

      <ul className="mt-2 flex justify-between gap-1">
        {trees.map((tree) => {
          const done = hasStamp(tree.id);
          const name = t(`talkingTrees.trees.${tree.id}.name`);
          return (
            <li key={tree.id}>
              <button
                type="button"
                onClick={() => onSelect(tree.id)}
                data-testid={`stamp-${tree.id}`}
                data-found={done ? "true" : "false"}
                aria-label={`${name}: ${done ? t("talkingTrees.found") : t("talkingTrees.notFound")}`}
                title={name}
                className={`flex ${compact ? "h-9 w-9" : "h-12 w-12"} items-center justify-center overflow-hidden rounded-full border-2 transition ${
                  done ? "border-sky-600" : "border-dashed border-slate-400 opacity-60"
                }`}
              >
                <img
                  src={tree.photo}
                  alt=""
                  className={`h-full w-full object-cover ${done ? "" : "grayscale"}`}
                />
              </button>
            </li>
          );
        })}
      </ul>
      {!allFound && !compact && (
        <p className="mt-2 text-xs opacity-80">{t("talkingTrees.hint")}</p>
      )}
    </div>
  );
}

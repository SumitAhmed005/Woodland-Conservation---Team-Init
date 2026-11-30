/**
 * ================================================================================
 * File: NarrationButton.jsx
 * Author: Jazrel Bueno (Team Init) 2026 Fall
 * Description: Reusable button for playing and stopping prerecorded narration
 * based on the selected website language.
 * ================================================================================
 */

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../locales/LanguageContext";
import { playAudio, stopAudio } from "../utils/audioController";

export default function NarrationButton({ filename }) {
  const { lang, t } = useLanguage();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const isAvailable = lang === "en" || lang === "fr";

  useEffect(() => {
    setIsPlaying(false);
    setHasError(false);

    if (!isAvailable) return;

    const audio = new Audio();

    audio.preload = "none";
    audio.src = `${import.meta.env.BASE_URL}audio/${lang}/${filename}`;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handleStop = () => setIsPlaying(false);

    const handleError = () => {
      setIsPlaying(false);
      setHasError(true);
      stopAudio(audio);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handleStop);
    audio.addEventListener("ended", handleStop);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handleStop);
      audio.removeEventListener("ended", handleStop);
      audio.removeEventListener("error", handleError);

      stopAudio(audio);
      audioRef.current = null;
    };
  }, [lang, filename, isAvailable]);

  const handleClick = async () => {
    const audio = audioRef.current;

    if (!audio || hasError) return;

    if (!audio.paused) {
      stopAudio(audio);
    } else {
      await playAudio(audio);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={!isAvailable || hasError}
        className="inline-flex items-center rounded-full px-4 py-2 text-base font-normal bg-sky-700 text-white shadow hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPlaying ? t("audio.stop") : t("audio.play")}
      </button>

      {hasError && (
        <p role="status" className="mt-2 text-sm">
          {lang === "fr"
            ? "L’enregistrement audio est actuellement indisponible."
            : "Audio recording is currently unavailable."}
        </p>
      )}
    </>
  );
}
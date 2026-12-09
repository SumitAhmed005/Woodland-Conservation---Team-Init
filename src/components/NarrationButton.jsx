/**
 * ================================================================================
 * File: NarrationButton.jsx
 * Author: Jazrel Bueno (Team Init) 2026 Fall
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Optional onEnded callback (used by Talking Trees stamps)
 * Description: Reusable button for playing and stopping prerecorded narration
 * based on the selected website language.
 * ================================================================================
 */

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../locales/LanguageContext";
import { playAudio, stopAudio } from "../utils/audioController";
import { IoVolumeHighOutline, IoStop } from "react-icons/io5";

export default function NarrationButton({ filename, onEnded }) {
  const { lang, t } = useLanguage();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  // Latest onEnded, kept in a ref so the audio isn't reloaded when it changes
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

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
    // Played to the very end (not stopped early)
    const handleEnded = () => {
      setIsPlaying(false);
      if (onEndedRef.current) onEndedRef.current();
    };

    const handleError = () => {
      setIsPlaying(false);
      setHasError(true);
      stopAudio(audio);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handleStop);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handleStop);
      audio.removeEventListener("ended", handleEnded);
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
        aria-pressed={isPlaying}
        className="inline-flex w-fit self-start items-center gap-1.5 rounded-full bg-sky-700 px-3.5 py-1.5 text-sm text-white shadow-sm transition hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPlaying ? <IoStop aria-hidden="true" /> : <IoVolumeHighOutline aria-hidden="true" />}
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
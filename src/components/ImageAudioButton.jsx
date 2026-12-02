import { useEffect, useState } from "react";
import { IoVolumeHighOutline, IoStopOutline } from "react-icons/io5";
import imageAudio from "../data/imageAudio.json";
import { subscribe, toggleImageAudio, stopImageAudio, getActiveId } from "../utils/imageAudioPlayer";
import { useLanguage } from "../locales/LanguageContext";

export default function ImageAudioButton({ id }) {
  const [activeId, setActiveId] = useState(null);
  const { lang } = useLanguage();

  useEffect(() => subscribe(setActiveId), []);
  useEffect(() => () => { if (getActiveId() === id) stopImageAudio(); }, [id]);
  useEffect(() => { if (getActiveId() === id) stopImageAudio(); }, [lang]);

  const baseSrc = id ? imageAudio[id] : null;
  const src =
    baseSrc && String(lang).startsWith("fr")
      ? baseSrc.replace("/audio/images/en/", "/audio/images/fr/")
      : baseSrc;
  if (!src) return null;

  const playing = activeId === id;
  return (
    <button
      type="button"
      aria-pressed={playing}
      aria-label={playing ? "Stop image description" : "Listen to image description"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#1e293b] shadow-md"
      onClick={(e) => { e.stopPropagation(); toggleImageAudio(id, src); }}
    >
      {playing ? <IoStopOutline /> : <IoVolumeHighOutline />}
    </button>
  );
}
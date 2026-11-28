import { useEffect, useState } from "react";
import { IoVolumeHighOutline, IoStopOutline } from "react-icons/io5";
import imageAudio from "../data/imageAudio.json";
import { subscribe, toggleImageAudio, stopImageAudio, getActiveId } from "../utils/imageAudioPlayer";

export default function ImageAudioButton({ id }) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => subscribe(setActiveId), []);
  useEffect(() => () => { if (getActiveId() === id) stopImageAudio(); }, [id]);

  const src = id ? imageAudio[id] : null;
  if (!src) return null;

  const playing = activeId === id;
  return (
    <button
      type="button"
      aria-pressed={playing}
      aria-label={playing ? "Stop image description" : "Listen to image description"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/90 text-slate-700 shadow-md"
      onClick={(e) => { e.stopPropagation(); toggleImageAudio(id, src); }}
    >
      {playing ? <IoStopOutline /> : <IoVolumeHighOutline />}
    </button>
  );
}
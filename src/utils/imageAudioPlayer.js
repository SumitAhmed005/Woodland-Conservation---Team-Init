import { playAudio, stopAudio } from "./audioController";

const player = typeof Audio !== "undefined" ? new Audio() : null;
let activeId = null;
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn(activeId));

export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const getActiveId = () => activeId;

export function stopImageAudio() {
  if (!player) return;
  stopAudio(player);
  activeId = null;
  notify();
}

export function toggleImageAudio(id, src) {
  if (!player) return;
  if (activeId === id) { stopImageAudio(); return; }

  stopImageAudio();
  player.src = src;

  const playback = playAudio(player, () => {
    activeId = null;
    notify();
  });

  activeId = id;
  notify();
}

if (player) player.addEventListener("ended", stopImageAudio);
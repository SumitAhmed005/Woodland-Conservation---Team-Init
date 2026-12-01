const player = typeof Audio !== "undefined" ? new Audio() : null;
let activeId = null;
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn(activeId));

export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const getActiveId = () => activeId;

export function stopImageAudio() {
  if (!player) return;
  player.pause();
  player.currentTime = 0;
  activeId = null;
  notify();
}

export function toggleImageAudio(id, src) {
  if (!player) return;
  if (activeId === id) { stopImageAudio(); return; }
  player.pause();
  player.src = src;
  activeId = id;
  notify();
  player.play().catch(() => stopImageAudio());
}

if (player) player.addEventListener("ended", stopImageAudio);
/**
 * ================================================================================
 * File: audioController.js
 * Author: Jazrel Bueno (Team Init) 2026 Fall
 * Description: Shared audio controller that prevents multiple audio recordings
 * from playing at the same time.
 * ================================================================================
 */

let activeAudio = null;

// Stop the currently playing audio
export function stopCurrentAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
}

// Play a recording and stop any previous recording
export async function playAudio(audio) {
  if (!audio) return false;

  const startTime = performance.now();

  stopCurrentAudio();

  activeAudio = audio;

  try {
    await audio.play();

    if (activeAudio !== audio) return false;

    const playbackTime = performance.now() - startTime;

    console.log("Audio file:", audio.src);
    console.log("Playback start time:", playbackTime.toFixed(2), "ms");
    console.log(
      "Playback requirement:",
      playbackTime <= 2000 ? "PASSED" : "FAILED"
    );

    return true;
  } catch (error) {
    if (activeAudio === audio) {
      activeAudio = null;
    }

    console.error("Audio playback failed:", error);
    return false;
  }
}

// Stop a specific recording
export function stopAudio(audio) {
  if (!audio) return;

  audio.pause();
  audio.currentTime = 0;

  if (activeAudio === audio) {
    activeAudio = null;
  }
}
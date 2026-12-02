/**
 * ================================================================================
 * File: audioController.js
 * Author: Jazrel Bueno (Team Init) 2026 Fall
 * Description: Shared audio controller that prevents multiple audio recordings
 * from playing at the same time.
 * ================================================================================
 */

let activeAudio = null;
let activeStopCallback = null;
let playbackRequest = 0;

// Stop the currently playing audio
export function stopCurrentAudio() {
  if (activeAudio) {
    const audio = activeAudio;
    const onStop = activeStopCallback;

    activeAudio = null;
    activeStopCallback = null;
    playbackRequest++;

    audio.pause();
    audio.currentTime = 0;

    if (typeof onStop === "function") {
      onStop();
    }
  }
}

// Play a recording and stop any previous recording
export async function playAudio(audio, onStop = null) {
  if (!audio) return false;

  const startTime = performance.now();

  stopCurrentAudio();

  activeAudio = audio;
  activeStopCallback = onStop;

  const request = ++playbackRequest;

  try {
    await audio.play();

    if (activeAudio !== audio || request !== playbackRequest) {
      return false;
    }

    const playbackTime = performance.now() - startTime;

    console.log("Audio file:", audio.src);
    console.log("Playback start time:", playbackTime.toFixed(2), "ms");
    console.log(
      "Playback requirement:",
      playbackTime <= 2000 ? "PASSED" : "FAILED"
    );

    return true;
  } catch (error) {
    if (activeAudio === audio && request === playbackRequest) {
      stopCurrentAudio();
      console.error("Audio playback failed:", error);
    }

    return false;
  }
}

// Stop a specific recording
export function stopAudio(audio) {
  if (!audio) return;

  if (activeAudio === audio) {
    stopCurrentAudio();
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}
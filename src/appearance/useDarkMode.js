/**
 * File: useDarkMode.js
 * Description: Dark and light theme logic. Tracks the current theme, toggles
 * Tailwind's "dark" class on <body>, and picks the matching background image.
 * Moved out of App.jsx (originally written by Group 26G) so everything about
 * appearance lives in src/appearance/.
 * Updated: Hafsa Zubair (Team Init) Fall 2026 - the site now remembers the
 * visitor's choice (saved in the browser), so it stays the same on every page
 * and on the next visit.
 */

import { useEffect, useState } from "react";
import lightModeBackdrop from "./backgrounds/lightmode.jpg";
import darkModeBackdrop from "./backgrounds/darkmode.jpg";

// Key used to save the visitor's choice in the browser
export const THEME_STORAGE_KEY = "woodland-theme";

/** Read the saved choice. Returns true for dark mode, false for light mode. */
function readSavedTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch {
    // Storage can be blocked (e.g. some private browsing modes): use light mode
    return false;
  }
}

/** Save the choice. Fails quietly if the browser blocks storage. */
function saveTheme(isDark) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Nothing to do: the mode still works, it just won't be remembered
  }
}

export default function useDarkMode() {
  // Start in the mode the visitor picked last time (light by default)
  const [dark, setDark] = useState(readSavedTheme);

  // Keep the <body> class and the saved choice in step with the state.
  // Body class is required for Tailwind's dark: variant to work globally.
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    saveTheme(dark);
  }, [dark]);

  const toggleDarkMode = () => setDark((current) => !current);

  const backgroundImage = dark ? darkModeBackdrop : lightModeBackdrop;

  return { dark, toggleDarkMode, backgroundImage };
}

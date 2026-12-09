/**
 * ================================================================================
 * File: useTreeStamps.js
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Keeps track of which Talking Trees a visitor has found (the stamps
 * game). Stamps are saved in localStorage so progress survives a page reload.
 * ================================================================================
 */

import { useCallback, useEffect, useState } from "react";

export const STAMPS_STORAGE_KEY = "talking-tree-stamps";

// Read saved stamps, ignoring anything that isn't a list of tree ids
const readStamps = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STAMPS_STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
};

export default function useTreeStamps(validIds = []) {
  const [stamps, setStamps] = useState(readStamps);

  // Save every change
  useEffect(() => {
    try {
      window.localStorage.setItem(STAMPS_STORAGE_KEY, JSON.stringify(stamps));
    } catch {
      /* storage blocked: stamps still work for this visit */
    }
  }, [stamps]);

  // Give a stamp for a tree (only once, and only for real trees)
  const addStamp = useCallback(
    (id) => {
      if (!validIds.includes(id)) return;
      setStamps((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [validIds]
  );

  const resetStamps = useCallback(() => setStamps([]), []);

  const found = stamps.filter((id) => validIds.includes(id));

  return {
    stamps: found,
    addStamp,
    resetStamps,
    hasStamp: (id) => found.includes(id),
    allFound: validIds.length > 0 && found.length === validIds.length,
  };
}

"use client";

import { useCallback, useSyncExternalStore } from "react";

// Motion is on by default; visitors can turn it off with the toggle, and the
// choice is saved in localStorage.
const KEY = "motion";
const EVENT = "motionpref";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function snapshot(): "full" | "reduced" {
  const saved = localStorage.getItem(KEY);
  return saved === "reduced" ? "reduced" : "full";
}

export function useMotion() {
  const motion = useSyncExternalStore(subscribe, snapshot, () => "full" as const);
  const toggle = useCallback(() => {
    localStorage.setItem(KEY, snapshot() === "full" ? "reduced" : "full");
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return { reduced: motion === "reduced", toggle };
}

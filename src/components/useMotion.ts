"use client";

import { useCallback, useSyncExternalStore } from "react";

// Motion preference: the visitor's explicit choice (saved in localStorage)
// wins; otherwise follow the OS "reduce motion" setting.
const KEY = "motion";
const EVENT = "motionpref";
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", cb);
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    mql.removeEventListener("change", cb);
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function snapshot(): "full" | "reduced" {
  const saved = localStorage.getItem(KEY);
  if (saved === "full" || saved === "reduced") return saved;
  return window.matchMedia(QUERY).matches ? "reduced" : "full";
}

export function useMotion() {
  const motion = useSyncExternalStore(subscribe, snapshot, () => "full" as const);
  const toggle = useCallback(() => {
    localStorage.setItem(KEY, snapshot() === "full" ? "reduced" : "full");
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return { reduced: motion === "reduced", toggle };
}

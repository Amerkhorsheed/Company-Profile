"use client";

import { useEffect } from "react";

/** Stops the page behind an overlay from scrolling while `locked`. */
export default function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [locked]);
}

"use client";

import { useEffect } from "react";

/** Calls `onDismiss` on Escape or on a pointer press outside `ref`, while `active`. */
export default function useDismiss(ref, active, onDismiss) {
  useEffect(() => {
    if (!active) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") onDismiss({ viaKeyboard: true });
    };
    const onPointer = (event) => {
      if (ref.current && !ref.current.contains(event.target)) onDismiss({ viaKeyboard: false });
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [ref, active, onDismiss]);
}

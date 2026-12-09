"use client";

import { useEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView.js";
import useReducedMotion from "../../hooks/useReducedMotion.js";

const format = (value) => Math.round(value).toLocaleString("en-US");
const easeOut = (t) => 1 - (1 - t) ** 3;

/** Counts up to `value` the first time it scrolls into view. Server HTML already shows the final figure. */
export default function AnimatedNumber({ value, duration = 1400 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setShown(value * easeOut(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value, duration]);

  return <span ref={ref}>{format(shown)}</span>;
}

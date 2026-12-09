"use client";

import { useRef } from "react";
import useInView from "../../hooks/useInView.js";

/** Lets CSS animations inside run only while the block is on screen (via the inherited --play variable). */
export default function PlayWhenVisible({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { rootMargin: "80px" });
  return (
    <div ref={ref} className={className} style={{ "--play": inView ? "running" : "paused" }}>
      {children}
    </div>
  );
}

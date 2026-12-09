"use client";

import { useEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView.js";

/**
 * Exposes visibility to CSS, so entrances and loops need no JavaScript of their own:
 * - data-armed: set after hydration, so the hidden "before" state never applies without JavaScript;
 * - data-active: set the first time the block is seen, and kept;
 * - --play: "running" only while the block is on screen, for ambient loops.
 */
export default function ActivateOnView({ children, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  const seen = useInView(ref, { once: true, rootMargin: "0px 0px -15% 0px" });
  const onScreen = useInView(ref, { rootMargin: "80px" });

  useEffect(() => setArmed(true), []);

  return (
    <Tag
      ref={ref}
      className={className}
      data-armed={armed}
      data-active={seen}
      style={{ "--play": onScreen ? "running" : "paused" }}
    >
      {children}
    </Tag>
  );
}

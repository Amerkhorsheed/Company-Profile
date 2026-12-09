"use client";

import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import styles from "./WaveCanvas.module.css";

const whenIdle = (callback) =>
  "requestIdleCallback" in window
    ? window.requestIdleCallback(callback, { timeout: 1500 })
    : window.setTimeout(callback, 400);

const cancelIdle = (handle) =>
  "cancelIdleCallback" in window ? window.cancelIdleCallback(handle) : window.clearTimeout(handle);

/**
 * Mounts the WebGL particle ribbon after the page is idle, runs it only while visible,
 * and leaves the static artwork in place when motion is reduced or WebGL is missing.
 */
export default function WaveCanvas({ className = "", onReady }) {
  const canvas = useRef(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced || !canvas.current) return undefined;
    let renderer = null;
    let observer = null;
    let resizeObserver = null;
    let visible = true;
    let cancelled = false;

    const sync = () => (visible && !document.hidden ? renderer?.start() : renderer?.stop());
    const onPointer = (event) => {
      const rect = canvas.current.getBoundingClientRect();
      renderer?.setPointer({
        x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((event.clientY - rect.top) / rect.height) * 2 - 1),
      });
    };
    const onLeave = () => renderer?.setPointer(null);

    const idle = whenIdle(async () => {
      const { default: createWaveRenderer } = await import("../../lib/wave/createWaveRenderer.js");
      if (cancelled || !canvas.current) return;
      try {
        renderer = createWaveRenderer(canvas.current);
      } catch {
        renderer = null;
      }
      if (!renderer) return;
      renderer.resize();
      resizeObserver = new ResizeObserver(() => renderer.resize());
      resizeObserver.observe(canvas.current);
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      observer.observe(canvas.current);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      sync();
      setReady(true);
      onReady?.();
    });

    return () => {
      cancelled = true;
      cancelIdle(idle);
      observer?.disconnect();
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      renderer?.destroy();
    };
  }, [reduced, onReady]);

  return <canvas ref={canvas} className={`${styles.canvas} ${className}`} data-ready={ready} aria-hidden="true" />;
}

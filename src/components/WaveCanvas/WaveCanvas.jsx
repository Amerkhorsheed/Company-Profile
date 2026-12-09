"use client";

import { useEffect, useRef, useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotion.js";
import styles from "./WaveCanvas.module.css";

const whenIdle = (callback) =>
  "requestIdleCallback" in window
    ? window.requestIdleCallback(callback, { timeout: 1200 })
    : window.setTimeout(callback, 300);

const cancelIdle = (handle) =>
  "cancelIdleCallback" in window ? window.cancelIdleCallback(handle) : window.clearTimeout(handle);

/**
 * Mounts the live WebGL hero scene once the page is idle, runs it only while visible,
 * and leaves the static artwork in place when motion is reduced or WebGL is unavailable.
 */
export default function WaveCanvas({ className = "" }) {
  const canvas = useRef(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (reduced || !element) return undefined;
    let renderer = null;
    let visible = true;
    let cancelled = false;
    const cleanups = [];
    const listen = (target, type, handler, options) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };

    const sync = () => (visible && !document.hidden ? renderer?.start() : renderer?.stop());
    const onPointer = (event) => {
      const rect = element.getBoundingClientRect();
      renderer?.setPointer({
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      });
    };
    const onScroll = () => {
      const rect = element.getBoundingClientRect();
      renderer?.setScroll(Math.min(1, Math.max(0, -rect.top / rect.height)));
    };
    const onContextLost = (event) => {
      event.preventDefault();
      renderer?.stop();
      setReady(false);
    };

    const idle = whenIdle(async () => {
      const { default: createWaveRenderer } = await import("../../lib/wave/createWaveRenderer.js");
      if (cancelled) return;
      try {
        renderer = createWaveRenderer(element);
      } catch {
        renderer = null;
      }
      if (!renderer) return;
      renderer.resize();
      onScroll();

      const resizeObserver = new ResizeObserver(() => renderer.resize());
      resizeObserver.observe(element);
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      visibility.observe(element);
      cleanups.push(() => resizeObserver.disconnect(), () => visibility.disconnect());

      listen(document, "visibilitychange", sync);
      listen(window, "pointermove", onPointer, { passive: true });
      listen(window, "scroll", onScroll, { passive: true });
      listen(document.documentElement, "pointerleave", () => renderer?.setPointer(null));
      listen(element, "webglcontextlost", onContextLost);
      sync();
      setReady(true);
    });

    return () => {
      cancelled = true;
      cancelIdle(idle);
      cleanups.forEach((cleanup) => cleanup());
      renderer?.destroy();
    };
  }, [reduced]);

  return <canvas ref={canvas} className={`${styles.canvas} ${className}`} data-ready={ready} aria-hidden="true" />;
}

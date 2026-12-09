"use client";

import { useLayoutEffect, useRef } from "react";
import { useScrollReveal } from "./useScrollReveal.js";

function openDetail(id) {
  const detail = document.getElementById(id);
  if (detail instanceof HTMLDetailsElement) detail.open = true;
  return detail;
}

export default function PageInteractions({ children }) {
  const page = useRef(null);
  useScrollReveal(page);

  useLayoutEffect(() => {
    function followHash() {
      if (window.location.hash) {
        openDetail(window.location.hash.slice(1))?.scrollIntoView();
      }
    }

    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  function openLinkedDetail(event) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const href = event.target.closest('a[href^="#"]')?.getAttribute("href");
    if (href) openDetail(href.slice(1));
  }

  return (
    <div ref={page} className="has-menu" onClick={openLinkedDetail}>
      {children}
    </div>
  );
}

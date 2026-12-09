"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "../assets.js";

const mobileLayout = "(max-width: 760px)";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);

  useEffect(() => {
    const layout = window.matchMedia(mobileLayout);
    const closeMenu = () => setMenuOpen(false);
    layout.addEventListener("change", closeMenu);
    return () => layout.removeEventListener("change", closeMenu);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggle.current.focus();
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  function followNavigation(event) {
    const link = event.target.closest("a");
    if (!link || !window.matchMedia(mobileLayout).matches) return;

    setMenuOpen(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Techno Solutions home">
          <img
            src={asset("techno-solutions-logo.svg")}
            alt="Techno Solutions"
          />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          ref={menuToggle}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>Menu</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav
          id="primary-navigation"
          className={menuOpen ? "primary-nav is-open" : "primary-nav"}
          aria-label="Main navigation"
          onClick={followNavigation}
        >
          <a href="#about">About</a>
          <a href="#solutions">Solutions</a>
          <a href="#process">How we work</a>
          <a href="#partners">Partners</a>
          <a className="nav-contact" href="#contact">
            Contact
            <span className="arrow arrow--up-right" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

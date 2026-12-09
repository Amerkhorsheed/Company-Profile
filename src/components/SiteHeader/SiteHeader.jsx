"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { nav } from "../../content/site.js";
import useDismiss from "../../hooks/useDismiss.js";
import useRouteChange from "../../hooks/useRouteChange.js";
import useScrollLock from "../../hooks/useScrollLock.js";
import useScrolled from "../../hooks/useScrolled.js";
import ButtonLink from "../ButtonLink/ButtonLink.jsx";
import Logo from "../Logo/Logo.jsx";
import DesktopNav from "./DesktopNav.jsx";
import MenuToggle from "./MenuToggle.jsx";
import MobileMenu from "./MobileMenu.jsx";
import styles from "./SiteHeader.module.css";

const MOBILE_MENU_ID = "mobile-menu";

/** The sticky site bar: brand, navigation and the primary call to action. */
export default function SiteHeader() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  const closeMenu = useCallback(({ viaKeyboard } = {}) => {
    setMenuOpen(false);
    if (viaKeyboard) toggle.current?.focus();
  }, []);

  useDismiss(header, menuOpen, closeMenu);
  useRouteChange(closeMenu);
  useScrollLock(menuOpen);

  return (
    <header ref={header} className={styles.header} data-solid={scrolled || menuOpen}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Techno Solutions home">
          <Logo title="Techno Solutions" />
        </Link>
        <DesktopNav links={nav} />
        <div className={styles.actions}>
          <ButtonLink href="/contact" className={styles.cta}>
            Talk to our team
          </ButtonLink>
          <MenuToggle
            ref={toggle}
            open={menuOpen}
            controls={MOBILE_MENU_ID}
            onToggle={() => setMenuOpen((open) => !open)}
          />
        </div>
      </div>
      <MobileMenu id={MOBILE_MENU_ID} open={menuOpen} links={nav} onNavigate={() => closeMenu()} />
    </header>
  );
}

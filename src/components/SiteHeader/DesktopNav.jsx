"use client";

import { useCallback, useRef, useState } from "react";
import useDismiss from "../../hooks/useDismiss.js";
import useRouteChange from "../../hooks/useRouteChange.js";
import NavLink from "./NavLink.jsx";
import SolutionsMenu from "./SolutionsMenu.jsx";
import SolutionsTrigger from "./SolutionsTrigger.jsx";
import styles from "./DesktopNav.module.css";

const MENU_ID = "solutions-menu";

/** Desktop navigation: the Solutions mega-menu plus the remaining top-level links. */
export default function DesktopNav({ links }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);
  const close = useCallback(() => setOpen(false), []);

  useDismiss(wrapper, open, close);
  useRouteChange(close);

  return (
    <nav className={styles.nav} aria-label="Main">
      <div
        ref={wrapper}
        className={styles.menuWrap}
        onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      >
        <SolutionsTrigger open={open} onToggle={() => setOpen((value) => !value)} controls={MENU_ID} />
        <SolutionsMenu id={MENU_ID} open={open} onNavigate={close} />
      </div>
      {links
        .filter((link) => link.href !== "/solutions")
        .map((link) => (
          <NavLink key={link.href} href={link.href}>
            {link.label}
          </NavLink>
        ))}
    </nav>
  );
}

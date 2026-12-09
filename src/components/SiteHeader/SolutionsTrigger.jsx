"use client";

import useIsActive from "../../hooks/useIsActive.js";
import Icon from "../Icon/Icon.jsx";
import styles from "./NavLink.module.css";

/** The "Solutions" nav button that opens the mega-menu. */
export default function SolutionsTrigger({ open, onToggle, controls }) {
  const active = useIsActive("/solutions");
  return (
    <button
      type="button"
      className={styles.link}
      aria-expanded={open}
      aria-controls={controls}
      aria-current={active ? "page" : undefined}
      onClick={onToggle}
    >
      Solutions
      <Icon name="chevronDown" className={styles.chevron} strokeWidth={2} />
    </button>
  );
}

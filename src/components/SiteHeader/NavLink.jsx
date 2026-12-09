"use client";

import Link from "next/link";
import useIsActive from "../../hooks/useIsActive.js";
import styles from "./NavLink.module.css";

/** A top-level navigation link that marks itself when its section is open. */
export default function NavLink({ href, children }) {
  const active = useIsActive(href);
  return (
    <Link href={href} className={styles.link} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

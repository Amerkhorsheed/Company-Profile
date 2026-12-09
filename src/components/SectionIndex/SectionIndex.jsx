"use client";

import useActiveSection from "../../hooks/useActiveSection.js";
import styles from "./SectionIndex.module.css";

/** A sticky "on this page" list that highlights the section being read. */
export default function SectionIndex({ items, label = "On this page" }) {
  const active = useActiveSection(items.map((item) => item.id));
  return (
    <nav className={styles.index} aria-label={label}>
      <p className={styles.label}>{label}</p>
      <ol className={styles.list} role="list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.link}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

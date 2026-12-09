import styles from "./ChipList.module.css";

/** A wrapping row of short capability labels. */
export default function ChipList({ items, label = "Capabilities", className = "" }) {
  return (
    <ul className={`${styles.list} ${className}`} role="list" aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.chip}>
          {item}
        </li>
      ))}
    </ul>
  );
}

import styles from "./Callout.module.css";

/** A tinted note that highlights one related service. */
export default function Callout({ title, children }) {
  return (
    <aside className={styles.callout}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{children}</p>
    </aside>
  );
}

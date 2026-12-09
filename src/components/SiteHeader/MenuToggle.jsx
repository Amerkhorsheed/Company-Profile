import styles from "./MenuToggle.module.css";

/** The mobile menu button with an animated two-line icon. */
export default function MenuToggle({ open, onToggle, controls, ref }) {
  return (
    <button
      ref={ref}
      type="button"
      className={styles.toggle}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
    >
      <span>{open ? "Close" : "Menu"}</span>
      <span className={styles.icon} aria-hidden="true" />
    </button>
  );
}

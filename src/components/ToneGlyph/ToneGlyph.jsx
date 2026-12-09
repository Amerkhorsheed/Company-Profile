import Icon from "../Icon/Icon.jsx";
import styles from "./ToneGlyph.module.css";

/** A rounded tile tinted with the surrounding division tone, holding one icon. */
export default function ToneGlyph({ icon, size = "md", className = "" }) {
  return (
    <span className={`${styles.glyph} ${styles[size]} ${className}`} aria-hidden="true">
      <Icon name={icon} className={styles.icon} />
    </span>
  );
}

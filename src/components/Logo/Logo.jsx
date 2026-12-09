import { BRAND_TEAL, LOGO_VIEWBOX, MARK_TILES, PILL_PATH, WORDMARK_PATH } from "./logoGeometry.js";
import styles from "./Logo.module.css";

/** Full-colour logo. The wordmark follows currentColor so it reads on light and dark surfaces. */
export default function Logo({ className = "", title = "Techno Solutions" }) {
  return (
    <svg
      className={`${styles.logo} ${className}`}
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {MARK_TILES.map(([fill, d], index) => (
        <path key={d} className={styles.tile} data-tile={index + 1} d={d} fill={fill} />
      ))}
      <path d={WORDMARK_PATH} fill="currentColor" />
      <path d={PILL_PATH} fill={BRAND_TEAL} />
    </svg>
  );
}

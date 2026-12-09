import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import styles from "./LogoGrid.module.css";

/** A ruled grid of logos, one per cell. */
export default function LogoGrid({ logos, label }) {
  return (
    <ul className={`${styles.grid} reveal-children`} role="list" aria-label={label}>
      {logos.map((logo) => (
        <li key={logo.src} className={styles.cell}>
          <BrandLogo logo={logo} className={styles.logo} />
        </li>
      ))}
    </ul>
  );
}

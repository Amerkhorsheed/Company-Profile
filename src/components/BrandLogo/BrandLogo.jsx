import styles from "./BrandLogo.module.css";

/** A third-party logo drawn as a single-colour mask that follows currentColor. */
export default function BrandLogo({ logo, className = "" }) {
  return (
    <span
      role="img"
      aria-label={logo.name}
      className={`${styles.logo} ${className}`}
      style={{ "--logo": `url("${logo.src}")`, "--ratio": logo.ratio }}
    />
  );
}

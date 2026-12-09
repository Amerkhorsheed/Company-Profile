import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import styles from "./LogoMarquee.module.css";

/** An endlessly scrolling strip of logos; the second copy only exists to make the loop seamless. */
export default function LogoMarquee({ logos, label }) {
  const track = (hidden) => (
    <ul className={styles.track} role="list" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <li key={logo.src} className={styles.item} style={{ "--ratio": logo.ratio }}>
          <BrandLogo logo={logo} className={styles.logo} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.marquee} aria-label={label} role="region">
      {track(false)}
      {track(true)}
    </div>
  );
}

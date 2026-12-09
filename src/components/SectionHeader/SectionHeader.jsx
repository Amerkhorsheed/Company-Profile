import Kicker from "../Kicker/Kicker.jsx";
import TwoPartHeading from "../TwoPartHeading/TwoPartHeading.jsx";
import styles from "./SectionHeader.module.css";

/** Kicker and heading, with an optional intro and actions beside or below them. */
export default function SectionHeader({ kicker, title, accent, intro, children, id, layout = "stacked", headingClass = "h1" }) {
  const hasSide = Boolean(intro || children);
  return (
    <header className={`${styles.header} ${styles[layout]} reveal`}>
      <div className={styles.titles}>
        {kicker && <Kicker>{kicker}</Kicker>}
        <TwoPartHeading id={id} title={title} accent={accent} className={headingClass} />
      </div>
      {hasSide && (
        <div className={styles.side}>
          {intro && <p className="lead">{intro}</p>}
          {children}
        </div>
      )}
    </header>
  );
}

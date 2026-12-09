import Breadcrumbs from "../Breadcrumbs/Breadcrumbs.jsx";
import TwoPartHeading from "../TwoPartHeading/TwoPartHeading.jsx";
import WaveImage from "../WaveImage/WaveImage.jsx";
import styles from "./PageHero.module.css";

/** The opening block of an inner page: breadcrumbs, title, lead and an optional aside. */
export default function PageHero({ trail, title, accent, lead, children, aside, wave = true }) {
  return (
    <section className={styles.hero}>
      {wave && <WaveImage className={styles.wave} sizes="(max-width: 860px) 140vw, 80vw" priority />}
      <div className={`container ${styles.inner}`} data-has-aside={Boolean(aside)}>
        <div className={styles.copy}>
          <div className="enter" style={{ "--i": 0 }}>
            <Breadcrumbs trail={trail} />
          </div>
          <TwoPartHeading as="h1" title={title} accent={accent} className={`display enter ${styles.title}`} />
          {lead && (
            <p className="lead enter" style={{ "--i": 2 }}>
              {lead}
            </p>
          )}
          {children && (
            <div className="enter" style={{ "--i": 3 }}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className={`${styles.aside} enter`} style={{ "--i": 2 }}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}

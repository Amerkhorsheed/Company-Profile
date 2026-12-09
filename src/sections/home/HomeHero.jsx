import ButtonLink from "../../components/ButtonLink/ButtonLink.jsx";
import HeroVisual from "../../components/HeroVisual/HeroVisual.jsx";
import StatList from "../../components/StatList/StatList.jsx";
import { site, stats } from "../../content/site.js";
import styles from "./HomeHero.module.css";

/** First screen: the promise, two clear next steps, and the proof figures. */
export default function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <HeroVisual />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`${styles.badge} enter`} style={{ "--i": 0 }}>
            <span className={styles.dot} aria-hidden="true" />
            Integrated technology partner since {site.founded}
          </p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            <span className={`${styles.line} enter`} style={{ "--i": 1 }}>
              Connected technology.
            </span>
            <span className={`${styles.line} heading-soft enter`} style={{ "--i": 2 }}>
              Built for real-world growth
            </span>
          </h1>
          <p className={`lead enter ${styles.lead}`} style={{ "--i": 3 }}>
            Techno Solutions brings software, energy, cybersecurity, smart systems, and design together through one
            integrated team.
          </p>
          <div className={`${styles.actions} enter`} style={{ "--i": 4 }}>
            <ButtonLink href="/solutions">Explore solutions</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Talk to our team
            </ButtonLink>
          </div>
        </div>
        <div className="enter" style={{ "--i": 5 }}>
          <StatList stats={stats} className={styles.stats} />
        </div>
      </div>
    </section>
  );
}

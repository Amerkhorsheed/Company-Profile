import LogoMarquee from "../../components/LogoMarquee/LogoMarquee.jsx";
import { clients } from "../../content/partners.js";
import styles from "./ClientStrip.module.css";

/** A quiet band of client logos right under the hero. */
export default function ClientStrip() {
  return (
    <section className={styles.strip} aria-labelledby="clients-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="clients-title" className={styles.title}>
          Trusted by teams at
        </h2>
        <LogoMarquee logos={clients} label="Our clients" />
      </div>
    </section>
  );
}

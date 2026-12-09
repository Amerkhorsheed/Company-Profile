import { site } from "../../content/site.js";
import ButtonLink from "../ButtonLink/ButtonLink.jsx";
import WaveImage from "../WaveImage/WaveImage.jsx";
import styles from "./CtaBand.module.css";

/** The closing call to action shown at the end of every page. */
export default function CtaBand() {
  return (
    <section className={`${styles.band} theme-dark`} aria-labelledby="cta-title">
      <WaveImage className={styles.wave} sizes="(max-width: 860px) 160vw, 90vw" />
      <div className={`container section ${styles.inner}`}>
        <h2 id="cta-title" className={`${styles.title} reveal`}>
          Let’s talk about <span className="heading-soft">your project.</span>
        </h2>
        <div className={`${styles.side} reveal`}>
          <p className="lead">Tell us what you’re building and where you need support.</p>
          <div className={styles.actions}>
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
            <ButtonLink href={site.contact.whatsapp.href} variant="ghost" icon="chat">
              WhatsApp us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

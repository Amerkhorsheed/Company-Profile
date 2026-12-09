import Callout from "../../components/Callout/Callout.jsx";
import Kicker from "../../components/Kicker/Kicker.jsx";
import styles from "./DivisionIntro.module.css";

/** The rest of a division's overview: supporting copy and its highlighted related service. */
export default function DivisionIntro({ solution }) {
  const [, ...more] = solution.overview.paragraphs;
  const { callout } = solution.overview;
  if (!more.length && !callout) return null;
  return (
    <section className={`section-tight theme-mist`} aria-label={`${solution.name} overview`}>
      <div className={`container ${styles.layout} reveal`}>
        <div className={styles.copy}>
          <Kicker>{solution.name}</Kicker>
          {more.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
        </div>
        {callout && <Callout title={callout.title}>{callout.description}</Callout>}
      </div>
    </section>
  );
}

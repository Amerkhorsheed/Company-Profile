import ActivateOnView from "../ActivateOnView/ActivateOnView.jsx";
import Icon from "../Icon/Icon.jsx";
import Spotlight from "../Spotlight/Spotlight.jsx";
import styles from "./ProcessSteps.module.css";

/**
 * The delivery process as a connected journey: nodes light up in sequence as the section arrives,
 * then a signal keeps relaying from step to step, pulsing each node it reaches.
 */
export default function ProcessSteps({ steps }) {
  const last = steps.length - 1;
  return (
    <ActivateOnView className={styles.wrap}>
      <Spotlight>
        <ol className={styles.steps} role="list">
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step} style={{ "--i": index, "--n": last }}>
              <div className={styles.track} aria-hidden="true">
                <span className={styles.node}>
                  <span className={styles.ping} />
                  <Icon name={step.icon} className={styles.icon} />
                </span>
                {index < last && (
                  <span className={styles.connector}>
                    <span className={styles.fill} />
                    <span className={styles.signal} />
                  </span>
                )}
              </div>
              <article className={styles.card} data-spotlight>
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.title}>
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className={styles.text}>{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </Spotlight>
    </ActivateOnView>
  );
}

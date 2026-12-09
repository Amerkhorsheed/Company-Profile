import { solutions } from "../../content/solutions.js";
import LogoMark from "../Logo/LogoMark.jsx";
import PlayWhenVisible from "../PlayWhenVisible/PlayWhenVisible.jsx";
import ToneGlyph from "../ToneGlyph/ToneGlyph.jsx";
import styles from "./IntegrationDiagram.module.css";

// Node positions on an ellipse around the hub, in percent of the diagram box.
const positions = solutions.map((_, i) => {
  const angle = (-90 + i * 72) * (Math.PI / 180);
  return { x: 50 + Math.cos(angle) * 38, y: 50 + Math.sin(angle) * 38 };
});

/** Five divisions linked to one core team, with signals travelling along each link. */
export default function IntegrationDiagram() {
  return (
    <PlayWhenVisible className={styles.diagram}>
      <svg className={styles.links} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <ellipse className={styles.orbit} cx="50" cy="50" rx="38" ry="38" />
        {positions.map((point, i) => (
          <g key={solutions[i].slug} className={`tone-${solutions[i].tone}`}>
            <line className={styles.link} x1="50" y1="50" x2={point.x} y2={point.y} />
            <line
              className={styles.pulse}
              style={{ animationDelay: `${i * 0.5}s` }}
              pathLength="100"
              x1={point.x}
              y1={point.y}
              x2="50"
              y2="50"
            />
          </g>
        ))}
      </svg>

      <div className={styles.hub}>
        <LogoMark className={styles.mark} />
        <span className={styles.hubLabel}>One team</span>
      </div>

      <ul className={styles.nodes} role="list" aria-label="Disciplines">
        {solutions.map((solution, i) => (
          <li
            key={solution.slug}
            className={`${styles.node} tone-${solution.tone}`}
            style={{ "--x": `${positions[i].x}%`, "--y": `${positions[i].y}%` }}
          >
            <ToneGlyph icon={solution.icon} />
            <span>{solution.name.replace(" Solutions", "")}</span>
          </li>
        ))}
      </ul>
    </PlayWhenVisible>
  );
}

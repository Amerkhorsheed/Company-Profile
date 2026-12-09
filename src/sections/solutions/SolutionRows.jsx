import ArtPanel from "../../components/ArtPanel/ArtPanel.jsx";
import ButtonLink from "../../components/ButtonLink/ButtonLink.jsx";
import ChipList from "../../components/ChipList/ChipList.jsx";
import Kicker from "../../components/Kicker/Kicker.jsx";
import { solutions } from "../../content/solutions.js";
import styles from "./SolutionRows.module.css";

/** Each division as an alternating row: illustration, summary, capabilities and a link to its page. */
export default function SolutionRows() {
  return (
    <section className="section" aria-label="All solutions">
      <ol className={`container ${styles.rows}`} role="list">
        {solutions.map((solution, index) => (
          <li
            key={solution.slug}
            id={solution.slug}
            className={`${styles.row} tone-${solution.tone} reveal`}
            data-flip={index % 2 === 1}
          >
            <ArtPanel slug={solution.slug} />
            <div className={styles.copy}>
              <Kicker>{solution.category}</Kicker>
              <h2 className="h1">{solution.name}</h2>
              <p className="lead">{solution.summary}</p>
              <ChipList items={solution.overview.capabilities} />
              <ButtonLink href={`/solutions/${solution.slug}`} variant="ghost">
                Explore {solution.name.replace(" Solutions", "")}
              </ButtonLink>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

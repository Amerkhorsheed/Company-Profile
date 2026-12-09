import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import SolutionCard from "../../components/SolutionCard/SolutionCard.jsx";
import TextLink from "../../components/TextLink/TextLink.jsx";
import { solutions } from "../../content/solutions.js";
import styles from "./SolutionsBento.module.css";

/** The five divisions as a bento grid: two feature cards, then three. */
export default function SolutionsBento() {
  return (
    <section className="section" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeader
          id="solutions-title"
          kicker="Our solutions"
          title="Five disciplines."
          accent="One connected system"
          layout="split"
          intro="Each division is a specialist team. Together they deliver connected systems through one point of contact."
        >
          <TextLink href="/solutions">Explore all solutions</TextLink>
        </SectionHeader>
        <ul className={`${styles.grid} reveal-children`} role="list">
          {solutions.map((solution, index) => (
            <li key={solution.slug} className={index < 2 ? styles.wide : styles.narrow}>
              <SolutionCard solution={solution} size={index < 2 ? "lg" : "md"} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

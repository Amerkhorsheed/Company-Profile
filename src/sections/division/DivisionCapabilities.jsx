import CapabilityBlock from "../../components/CapabilityBlock/CapabilityBlock.jsx";
import SectionIndex from "../../components/SectionIndex/SectionIndex.jsx";
import styles from "./DivisionCapabilities.module.css";

/** Every service in a division, with a sticky index beside them on wide screens. */
export default function DivisionCapabilities({ solution, extraIndex = [] }) {
  if (!solution.sections.length) return null;
  const index = [...solution.sections.map(({ id, label }) => ({ id, label })), ...extraIndex];
  return (
    <section className="section" aria-label={`${solution.name} services`}>
      <div className={`container ${styles.layout}`}>
        <aside className={styles.aside}>
          <SectionIndex items={index} />
        </aside>
        <div>
          {solution.sections.map((section) => (
            <CapabilityBlock key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}

import BenefitGrid from "../../components/BenefitGrid/BenefitGrid.jsx";
import IntegrationDiagram from "../../components/IntegrationDiagram/IntegrationDiagram.jsx";
import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import { benefits } from "../../content/company.js";
import styles from "./WhyTechno.module.css";

/** Why one integrated partner: the connection diagram beside the four differentiators. */
export default function WhyTechno() {
  return (
    <section className={`section theme-dark ${styles.band}`} aria-labelledby="why-title">
      <div className="container">
        <SectionHeader
          id="why-title"
          kicker="What sets us apart"
          title="Better together."
          accent="Built to perform"
          layout="split"
          intro="Five disciplines. One accountable team. Solutions built around your business."
        />
        <div className={styles.layout}>
          <div className="reveal">
            <IntegrationDiagram />
          </div>
          <BenefitGrid benefits={benefits} />
        </div>
      </div>
    </section>
  );
}

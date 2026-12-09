import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import TileGrid from "../../components/TileGrid/TileGrid.jsx";
import { softwareEcosystem } from "../../content/partners.js";
import styles from "./Ecosystem.module.css";

/** The business platforms the team implements and connects. */
export default function Ecosystem() {
  return (
    <section id="software-ecosystem" className={`section theme-dark ${styles.anchor}`} aria-labelledby="ecosystem-title">
      <div className="container">
        <SectionHeader
          id="ecosystem-title"
          kicker={softwareEcosystem.label}
          title={softwareEcosystem.title}
          accent={softwareEcosystem.accent}
          intro={softwareEcosystem.text}
          layout="split"
        />
        <TileGrid tiles={softwareEcosystem.platforms} label="Platforms we work with" />
      </div>
    </section>
  );
}

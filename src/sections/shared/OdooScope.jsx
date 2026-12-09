import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import TileGrid from "../../components/TileGrid/TileGrid.jsx";
import { odooScope } from "../../content/partners.js";
import styles from "./OdooScope.module.css";

/** The Odoo modules the team implements. */
export default function OdooScope() {
  return (
    <section id="odoo-scope" className={`section ${styles.anchor}`} aria-labelledby="odoo-scope-title">
      <div className="container">
        <SectionHeader
          id="odoo-scope-title"
          kicker={odooScope.label}
          title={odooScope.title}
          accent={odooScope.accent}
          intro={odooScope.text}
          layout="split"
        />
        <TileGrid tiles={odooScope.modules} label="Odoo modules" />
      </div>
    </section>
  );
}

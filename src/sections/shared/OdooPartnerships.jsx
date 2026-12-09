import PartnershipCard from "../../components/PartnershipCard/PartnershipCard.jsx";
import { odooPartnerships } from "../../content/partners.js";
import styles from "./OdooPartnerships.module.css";

/** Both official Odoo partnerships, one after the other. */
export default function OdooPartnerships({ id = "odoo", className = "" }) {
  return (
    <section id={id} className={`section ${styles.anchor} ${className}`} aria-label="Odoo partnerships">
      <div className={`container ${styles.stack}`}>
        {odooPartnerships.map((partnership, index) => (
          <PartnershipCard key={partnership.id} partnership={partnership} flip={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

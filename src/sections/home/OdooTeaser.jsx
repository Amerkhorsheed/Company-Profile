import ButtonLink from "../../components/ButtonLink/ButtonLink.jsx";
import ChipList from "../../components/ChipList/ChipList.jsx";
import Kicker from "../../components/Kicker/Kicker.jsx";
import PartnerLockup from "../../components/PartnerLockup/PartnerLockup.jsx";
import PartnerMark from "../../components/PartnerMark/PartnerMark.jsx";
import TextLink from "../../components/TextLink/TextLink.jsx";
import TwoPartHeading from "../../components/TwoPartHeading/TwoPartHeading.jsx";
import { odooPartnerships } from "../../content/partners.js";
import styles from "./OdooTeaser.module.css";

/** Highlights the official Odoo partnership, with a route to the full partners page. */
export default function OdooTeaser() {
  const [techno, ejaf] = odooPartnerships;
  return (
    <section className="section theme-mist" aria-labelledby="odoo-title">
      <div className={`container ${styles.layout}`}>
        <div className={`${styles.copy} reveal`}>
          <Kicker>{techno.label}</Kicker>
          <TwoPartHeading id="odoo-title" title={techno.title} accent={techno.accent} className="h1" />
          <p className="lead">{techno.description}</p>
          <ChipList items={techno.capabilities} />
          <div className={styles.actions}>
            <ButtonLink href="/partners">See our partnerships</ButtonLink>
            <TextLink href={techno.href} icon="arrowUpRight">
              {techno.linkLabel}
            </TextLink>
          </div>
        </div>
        <div className={`${styles.plates} reveal`}>
          <PartnerLockup>
            <PartnerMark partnership={techno} />
          </PartnerLockup>
          <p className={styles.note}>
            Regional strength with <strong>{ejaf.title}</strong>, {ejaf.accent.replace("Odoo", "an Odoo")} in Iraq.
          </p>
        </div>
      </div>
    </section>
  );
}

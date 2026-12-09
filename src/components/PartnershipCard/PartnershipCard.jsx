import ChipList from "../ChipList/ChipList.jsx";
import Kicker from "../Kicker/Kicker.jsx";
import PartnerLockup from "../PartnerLockup/PartnerLockup.jsx";
import PartnerMark from "../PartnerMark/PartnerMark.jsx";
import TextLink from "../TextLink/TextLink.jsx";
import TwoPartHeading from "../TwoPartHeading/TwoPartHeading.jsx";
import styles from "./PartnershipCard.module.css";

/** One Odoo partnership: logo plate beside its story and a link to the official profile. */
export default function PartnershipCard({ partnership, flip = false, headingLevel = "h2" }) {
  const headingId = `partnership-${partnership.id}`;
  return (
    <article className={`${styles.card} reveal`} data-flip={flip} aria-labelledby={headingId}>
      <div className={styles.copy}>
        <Kicker>{partnership.label}</Kicker>
        <TwoPartHeading
          as={headingLevel}
          id={headingId}
          title={partnership.title}
          accent={partnership.accent}
          className="h1"
        />
        <p className="lead">{partnership.description}</p>
        <ChipList items={partnership.capabilities} />
        <TextLink href={partnership.href} icon="arrowUpRight">
          {partnership.linkLabel}
        </TextLink>
      </div>
      <PartnerLockup>
        <PartnerMark partnership={partnership} />
      </PartnerLockup>
    </article>
  );
}

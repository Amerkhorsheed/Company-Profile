import Callout from "../Callout/Callout.jsx";
import ChipList from "../ChipList/ChipList.jsx";
import DetailList from "../DetailList/DetailList.jsx";
import FlowSteps from "../FlowSteps/FlowSteps.jsx";
import Kicker from "../Kicker/Kicker.jsx";
import TextLink from "../TextLink/TextLink.jsx";
import ToneGlyph from "../ToneGlyph/ToneGlyph.jsx";
import TwoPartHeading from "../TwoPartHeading/TwoPartHeading.jsx";
import styles from "./CapabilityBlock.module.css";

/** One service within a division: heading, copy and whatever supporting detail it carries. */
export default function CapabilityBlock({ section }) {
  const { id, label, title, accent, icon, paragraphs = [], items, flow, references, callout, capabilities, link } = section;
  return (
    <article id={id} className={`${styles.block} reveal`} aria-labelledby={`${id}-title`}>
      <div className={styles.head}>
        {icon && <ToneGlyph icon={icon} size="lg" />}
        <Kicker>{label}</Kicker>
      </div>
      <TwoPartHeading id={`${id}-title`} title={title} accent={accent} className={`h1 ${styles.title}`} />
      <div className={styles.body}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {flow && <FlowSteps steps={flow} />}
      {items && <DetailList items={items} />}
      {references && <ChipList items={references} label="Lighting references" />}
      {callout && <Callout title={callout.title}>{callout.description}</Callout>}
      {capabilities && (
        <div className={styles.capabilities}>
          <p className={styles.capLabel}>What we deliver</p>
          <ChipList items={capabilities} />
        </div>
      )}
      {link && (
        <TextLink href={link.href} icon="arrowUpRight">
          {link.label}
        </TextLink>
      )}
    </article>
  );
}

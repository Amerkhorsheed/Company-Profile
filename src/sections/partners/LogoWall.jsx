import LogoGrid from "../../components/LogoGrid/LogoGrid.jsx";
import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";

/** A titled section of logos, used for technology partners and for clients. */
export default function LogoWall({ id, kicker, title, intro, logos, className = "" }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader id={`${id}-title`} kicker={kicker} title={title} intro={intro} layout="split" />
        <LogoGrid logos={logos} label={title} />
      </div>
    </section>
  );
}

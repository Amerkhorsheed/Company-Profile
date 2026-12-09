import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import { site } from "../../content/site.js";
import styles from "./Locations.module.css";

/** Where the team is based and works. */
export default function Locations() {
  return (
    <section className="section theme-mist" aria-labelledby="locations-title">
      <div className="container">
        <SectionHeader id="locations-title" kicker="Where we work" title="Damascus. Dubai. Baghdad." headingClass="h1" />
        <ul className={`${styles.grid} reveal-children`} role="list">
          {site.locations.map((location, index) => (
            <li key={location.city} className={styles.card} data-tile={index + 1}>
              <span className={styles.tile} aria-hidden="true" />
              <h3 className={styles.city}>{location.city}</h3>
              <p className={styles.country}>{location.country}</p>
              <p className={styles.note}>{location.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

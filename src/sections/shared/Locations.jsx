import ActivateOnView from "../../components/ActivateOnView/ActivateOnView.jsx";
import CityEmblem from "../../components/CityEmblem/CityEmblem.jsx";
import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import Spotlight from "../../components/Spotlight/Spotlight.jsx";
import { site } from "../../content/site.js";
import styles from "./Locations.module.css";

/** Where the team is based and works, each city led by its animated landmark emblem. */
export default function Locations() {
  return (
    <section className="section theme-mist" aria-labelledby="locations-title">
      <div className="container">
        <SectionHeader id="locations-title" kicker="Where we work" title="Damascus. Dubai. Baghdad." headingClass="h1" />
        <ActivateOnView className={styles.wrap}>
          <Spotlight>
            <ul className={styles.grid} role="list">
              {site.locations.map((location, index) => (
                <li
                  key={location.city}
                  className={`${styles.card} tone-${location.tone}`}
                  style={{ "--card": index }}
                  data-spotlight
                >
                  <div className={styles.emblem}>
                    <CityEmblem city={location.city} />
                  </div>
                  <div className={styles.body}>
                    <h3 className={styles.city}>{location.city}</h3>
                    <p className={styles.country}>{location.country}</p>
                    <p className={styles.note}>
                      <span className={styles.pin} aria-hidden="true" />
                      {location.note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Spotlight>
        </ActivateOnView>
      </div>
    </section>
  );
}

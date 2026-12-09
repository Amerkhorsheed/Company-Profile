import DivisionArt from "../DivisionArt/DivisionArt.jsx";
import styles from "./ArtPanel.module.css";

/** A division illustration framed on its tinted tile. */
export default function ArtPanel({ slug }) {
  return (
    <div className={styles.panel}>
      <DivisionArt slug={slug} className={styles.art} />
    </div>
  );
}

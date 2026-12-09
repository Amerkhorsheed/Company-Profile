import styles from "./TileGrid.module.css";

/** Small name-and-description tiles, e.g. Odoo modules or partner platforms. */
export default function TileGrid({ tiles, label }) {
  return (
    <ul className={`${styles.grid} reveal-children`} role="list" aria-label={label}>
      {tiles.map(([name, description]) => (
        <li key={name} className={styles.tile}>
          <span className={styles.mark} aria-hidden="true" />
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.text}>{description}</p>
        </li>
      ))}
    </ul>
  );
}

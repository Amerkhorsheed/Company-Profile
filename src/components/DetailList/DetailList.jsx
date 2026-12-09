import Icon from "../Icon/Icon.jsx";
import styles from "./DetailList.module.css";

/** A list of named items, each with a short description. */
export default function DetailList({ items }) {
  return (
    <ul className={styles.list} role="list">
      {items.map((item) => (
        <li key={item.label} className={styles.item}>
          <Icon name="check" className={styles.icon} strokeWidth={2.25} />
          <div>
            <h3 className={styles.label}>{item.label}</h3>
            <p className={styles.text}>{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

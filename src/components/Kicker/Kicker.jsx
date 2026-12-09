import styles from "./Kicker.module.css";

/** A short context label above a heading, marked with two small brand tiles. */
export default function Kicker({ children, as: Tag = "p", className = "" }) {
  return <Tag className={`${styles.kicker} ${className}`}>{children}</Tag>;
}

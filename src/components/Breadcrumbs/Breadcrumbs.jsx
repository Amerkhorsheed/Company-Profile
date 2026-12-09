import Link from "next/link";
import Icon from "../Icon/Icon.jsx";
import styles from "./Breadcrumbs.module.css";

/** A trail of parent pages ending in the current one. */
export default function Breadcrumbs({ trail }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.trail} role="list">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={crumb.label} className={styles.crumb}>
              {last ? (
                <span aria-current="page">{crumb.label}</span>
              ) : (
                <>
                  <Link href={crumb.href}>{crumb.label}</Link>
                  <Icon name="chevronRight" className={styles.separator} />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

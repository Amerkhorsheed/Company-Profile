import Icon from "../Icon/Icon.jsx";
import SmartLink from "../SmartLink/SmartLink.jsx";
import styles from "./ButtonLink.module.css";

/** A link styled as a button. Variants: "primary" (solid) and "ghost" (outlined). */
export default function ButtonLink({ href, children, variant = "primary", icon = "arrowRight", className = "" }) {
  return (
    <SmartLink href={href} className={`${styles.button} ${styles[variant]} ${className}`}>
      <span>{children}</span>
      {icon && <Icon name={icon} className={styles.icon} />}
    </SmartLink>
  );
}

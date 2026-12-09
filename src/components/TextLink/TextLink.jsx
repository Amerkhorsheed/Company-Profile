import Icon from "../Icon/Icon.jsx";
import SmartLink from "../SmartLink/SmartLink.jsx";
import styles from "./TextLink.module.css";

/** An inline link with an underline that draws in on hover. */
export default function TextLink({ href, children, icon = "arrowRight", className = "" }) {
  return (
    <SmartLink href={href} className={`${styles.link} ${className}`}>
      <span className={styles.label}>{children}</span>
      {icon && <Icon name={icon} className={styles.icon} />}
    </SmartLink>
  );
}

import Image from "next/image";
import odooLogo from "../../../public/brand/odoo-logo.svg";
import styles from "./PartnerLockup.module.css";

/** A partner's mark (passed as children) set beside the Odoo wordmark on a dark plate. */
export default function PartnerLockup({ children }) {
  return (
    <div className={`${styles.plate} theme-dark`}>
      <div className={styles.partner}>{children}</div>
      <span className={styles.divider} aria-hidden="true" />
      <Image className={styles.odoo} src={odooLogo} alt="Odoo" unoptimized />
    </div>
  );
}

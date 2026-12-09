import Image from "next/image";
import Icon from "../../components/Icon/Icon.jsx";
import { site } from "../../content/site.js";
import styles from "./ContactChannels.module.css";

const channels = [
  { key: "whatsapp", icon: "chat", label: "WhatsApp", external: true },
  { key: "email", icon: "mail", label: "Email" },
  { key: "address", icon: "pin", label: "Visit us", external: true },
];

/** The direct ways to reach the team, plus a QR code for phones. */
export default function ContactChannels() {
  return (
    <aside className={styles.panel} aria-labelledby="channels-title">
      <h2 id="channels-title" className="h3">
        Reach us directly
      </h2>
      <ul className={styles.list} role="list">
        {channels.map(({ key, icon, label, external }) => {
          const channel = site.contact[key];
          return (
            <li key={key}>
              <a
                className={styles.link}
                href={channel.href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className={styles.icon}>
                  <Icon name={icon} />
                </span>
                <span>
                  <span className={styles.label}>{label}</span>
                  <span className={styles.value}>{channel.label}</span>
                </span>
                <Icon name="arrowUpRight" className={styles.arrow} />
              </a>
            </li>
          );
        })}
      </ul>
      <figure className={styles.qr}>
        <Image src="/brand/contact-qr.svg" alt="QR code to contact Techno Solutions" width={112} height={112} unoptimized />
        <figcaption>
          <strong>Scan to contact</strong>
          <span>Open our contact details on your phone.</span>
        </figcaption>
      </figure>
    </aside>
  );
}

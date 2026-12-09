import ContactForm from "../../components/ContactForm/ContactForm.jsx";
import ContactChannels from "./ContactChannels.jsx";
import styles from "./ContactBody.module.css";

/** The enquiry form beside the direct contact channels. */
export default function ContactBody() {
  return (
    <section className="section-tight" aria-label="Contact options">
      <div className={`container ${styles.layout}`}>
        <div className={`${styles.form} enter`} style={{ "--i": 3 }}>
          <ContactForm />
        </div>
        <div className="enter" style={{ "--i": 4 }}>
          <ContactChannels />
        </div>
      </div>
    </section>
  );
}

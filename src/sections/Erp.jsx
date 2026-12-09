import { asset } from "../assets.js";
import ServiceDetail from "../ServiceDetail.jsx";

const partnershipStyles = `
.erp-partnership {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  align-items: center;
  min-height: clamp(30rem, 56.25vw, 67.5rem);
  background: #000;
  padding-block: clamp(3.5rem, 6vw, 7rem);
}

.erp-partnership__wave {
  position: absolute;
  inset: 4.8% -0.3% 0 0;
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
  opacity: 0.15;
  filter: blur(5px);
}

.erp-partnership--techno .erp-partnership__wave {
  inset: 0.2% -6.4% 0 -5.7%;
}

.erp-partnership__wave img {
  position: absolute;
  inset: 0.2% auto auto -24.64%;
  width: 125.78%;
  height: 141.55%;
  max-width: none;
}

.erp-partnership__layout {
  display: grid;
  grid-template-columns: minmax(0, 44fr) minmax(0, 53fr);
  grid-template-areas: "copy card";
  align-items: center;
  gap: clamp(1.5rem, 6.25vw, 7.5rem);
}

.erp-partnership__copy {
  grid-area: copy;
}

.erp-partnership__heading,
.erp-panel--neutral .erp-panel-copy .framed-heading {
  text-align: start;
}

.erp-partnership__heading h2 {
  margin: 0;
  color: #f4f7fb;
  font-size: clamp(2rem, 3.75vw, 4.5rem);
  font-weight: 700;
  line-height: 1.11;
  letter-spacing: -0.035em;
  overflow-wrap: anywhere;
}

.erp-partnership__heading h2 span {
  color: #5ad8c5;
}

.erp-partnership__heading .eyebrow {
  margin-top: clamp(0.5rem, 0.8vw, 1rem);
  color: #fff;
}

.erp-partnership__description {
  margin-top: clamp(1.25rem, 2.5vw, 3rem);
  color: #a3b6cc;
  font-size: clamp(1rem, 1.355vw, 1.625rem);
  line-height: 1.385;
}

.erp-partnership__copy .capabilities {
  margin-top: clamp(1.25rem, 3vw, 3.75rem);
  border-top: 1px solid #303d4a;
  color: #fff;
  font-size: clamp(0.75rem, 1.04vw, 1.25rem);
}

.erp-partnership__card {
  grid-area: card;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  min-height: clamp(13rem, 20.31vw, 24.375rem);
  padding: 1rem clamp(0.75rem, 1.6vw, 2rem);
  background: #0e151e;
  border: 1.5px solid #344457;
  border-radius: clamp(1rem, 1.67vw, 2rem);
}

.erp-partnership__logos {
  grid-row: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.28fr) 1.5px minmax(0, 1fr);
  align-items: center;
  justify-items: center;
}

.erp-partnership__logo {
  display: block;
  height: auto;
}

.erp-partnership__logo--techno {
  max-width: min(82%, 311.702px);
}

.erp-partnership__logo--ejaf {
  max-width: min(55%, 167px);
}

.erp-partnership__logo--odoo {
  max-width: min(78%, 194px);
}

.erp-partnership__separator {
  width: 100%;
  height: clamp(2.5rem, 5.73vw, 6.875rem);
  background: #cdd4dc;
}

.erp-partnership__link.text-link {
  grid-row: 3;
  align-self: center;
  justify-self: center;
  color: #fff;
  text-align: center;
  font-size: clamp(0.875rem, 1.15vw, 1.375rem);
}

#erp.erp-section,
#erp .erp-accordion,
.erp-panel.erp-panel--neutral {
  background: #000;
}

.erp-panel.erp-panel--neutral::before,
.erp-panel.erp-panel--neutral::after {
  background: none;
}

@media (width > 760px) {
  .erp-partnership--ejaf .erp-partnership__layout {
    grid-template-columns: minmax(0, 53fr) minmax(0, 44fr);
    grid-template-areas: "card copy";
  }
}

@media (max-width: 760px) {
  .erp-partnership {
    min-height: 0;
  }

  .erp-partnership__layout {
    grid-template-columns: 1fr;
    grid-template-areas: "copy" "card";
  }

  .erp-partnership__wave img {
    object-fit: cover;
    object-position: center;
  }
}
`;

const partnerships = [
  {
    id: "techno",
    title: "Official Odoo",
    accent: "Partner",
    label: "Odoo ERP implementation",
    description:
      "Through our software division, Strato Solutions, we implement Odoo around your workflows, connect it to your existing systems, and support your team in Arabic and English.",
    capabilities: "Customization · Data migration · Training",
    logo: "contact-techno-logo.svg",
    company: "Techno Solutions",
    href: "https://www.odoo.com/partners/techno-solutions-22910677",
    linkLabel: "View our Odoo Ready Partner profile",
  },
  {
    id: "ejaf",
    title: "EJAF Technology",
    accent: "Odoo Gold Partner",
    label: "Official partnership · Iraq",
    description:
      "EJAF Technology is an official Odoo Gold Partner in Iraq. Its team implements and customizes Odoo ERP for finance, purchasing, sales, inventory, and manufacturing.",
    capabilities: "ERP implementation · Customization · Consulting",
    logo: "ejaf-technology-logo.png",
    company: "EJAF Technology",
    href: "https://www.odoo.com/partners?search=Ejaf",
    linkLabel: "View EJAF’s Odoo Gold Partner profile",
  },
];

function OdooPartnership({ partnership }) {
  const {
    id,
    title,
    accent,
    label,
    description,
    capabilities,
    logo,
    company,
    href,
    linkLabel,
  } = partnership;
  const headingId = `erp-partnership-${id}-title`;

  return (
    <article
      className={`erp-partnership erp-partnership--${id}`}
      aria-labelledby={headingId}
    >
      <div className="erp-partnership__wave" aria-hidden="true">
        <img
          src={asset("particle-wave.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="container erp-partnership__layout">
        <div className="erp-partnership__copy" data-reveal="">
          <div className="erp-partnership__heading">
            <h2 id={headingId}>
              {title}
              <br />
              <span>{accent}</span>
            </h2>
            <p className="eyebrow">{label}</p>
          </div>
          <p className="erp-partnership__description">{description}</p>
          <p className="capabilities">{capabilities}</p>
        </div>
        <div
          className="erp-partnership__card"
          data-reveal=""
          style={{ "--reveal-delay": "140ms" }}
        >
          <div className="erp-partnership__logos">
            <img
              className={`erp-partnership__logo erp-partnership__logo--${id}`}
              src={asset(logo)}
              alt={company}
              loading="lazy"
              decoding="async"
            />
            <span className="erp-partnership__separator" aria-hidden="true"></span>
            <img
              className="erp-partnership__logo erp-partnership__logo--odoo"
              src={asset("odoo-logo.svg")}
              alt="Odoo"
              loading="lazy"
              decoding="async"
            />
          </div>
          <a className="text-link erp-partnership__link" href={href}>
            {linkLabel}{" "}
            <span className="arrow arrow--up-right" aria-hidden="true"></span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Erp() {
  return (
    <section id="erp" className="erp-section">
      <style>{partnershipStyles}</style>
      {partnerships.map((partnership) => (
        <OdooPartnership key={partnership.id} partnership={partnership} />
      ))}
      <div className="erp-accordion">
        <ServiceDetail
          id="odoo-scope"
          name="erp-details"
          label="Odoo implementation scope"
          fullScreen
        >
          <div className="erp-panel erp-panel--neutral">
            <div className="container erp-panel-layout">
              <div className="erp-panel-copy">
                <div className="framed-heading" data-reveal="">
                  <h2>
                    Business operations,
                    <br />
                    <span>connected in one system</span>
                  </h2>
                  <p className="eyebrow">Odoo implementation scope</p>
                </div>
                <p
                  className="erp-panel-text"
                  data-reveal=""
                  style={{ "--reveal-delay": "120ms" }}
                >
                  Odoo is an open-source business platform that brings sales,
                  customer relationships, human resources, inventory, and
                  accounting into one connected system. Techno Solutions
                  configures the platform around your workflows so teams can
                  work from one clear source of truth.
                </p>
                <p
                  className="capabilities"
                  data-reveal=""
                  style={{ "--reveal-delay": "240ms" }}
                >
                  Configuration · Integration · Training &amp; support
                </p>
              </div>
              <ul className="platform-grid" data-reveal-group="90">
                <li>
                  <h3>Accounting</h3>
                  <p>Invoicing &amp; finance</p>
                </li>
                <li>
                  <h3>Projects</h3>
                  <p>Tasks &amp; timesheets</p>
                </li>
                <li>
                  <h3>HR</h3>
                  <p>People &amp; payroll</p>
                </li>
                <li>
                  <h3>Sales</h3>
                  <p>Quotes &amp; orders</p>
                </li>
                <li>
                  <h3>Inventory</h3>
                  <p>Stock &amp; warehouses</p>
                </li>
                <li>
                  <h3>CRM</h3>
                  <p>Leads &amp; pipeline</p>
                </li>
              </ul>
            </div>
          </div>
        </ServiceDetail>
        <ServiceDetail
          id="software-ecosystem"
          name="erp-details"
          label="Software ecosystem"
          fullScreen
        >
          <div className="erp-panel erp-panel--neutral">
            <div className="container erp-panel-layout">
              <div className="erp-panel-copy">
                <div className="framed-heading" data-reveal="">
                  <h2>
                    Platforms that
                    <br />
                    <span>extend your capabilities</span>
                  </h2>
                  <p className="eyebrow">Software ecosystem</p>
                </div>
                <p
                  className="erp-panel-text"
                  data-reveal=""
                  style={{ "--reveal-delay": "120ms" }}
                >
                  We connect the platforms your teams already use with the
                  systems your business needs next, helping operations stay
                  consistent and data stay connected.
                </p>
              </div>
              <ul className="platform-grid" data-reveal-group="90">
                <li>
                  <h3>Odoo</h3>
                  <p>ERP / CRM</p>
                </li>
                <li>
                  <h3>Pixel Point</h3>
                  <p>Restaurant management</p>
                </li>
                <li>
                  <h3>iiko</h3>
                  <p>Restaurant operations</p>
                </li>
                <li>
                  <h3>Hotelogix</h3>
                  <p>Hotel management</p>
                </li>
                <li>
                  <h3>The One</h3>
                  <p>
                    Accounting, sales &amp; inventory · Real estate management
                  </p>
                </li>
                <li>
                  <h3>WinSoft</h3>
                  <p>School &amp; university management</p>
                </li>
              </ul>
            </div>
          </div>
        </ServiceDetail>
      </div>
    </section>
  );
}


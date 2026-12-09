import { asset } from "../assets.js";

const clientLogos = [
  ["pepsi.png", "Pepsi"],
  ["chili-house.png", "Chili House"],
  ["new-park.png", "New Park"],
  ["subway.png", "Subway"],
  ["damasgate.png", "DamasGate Wholesale"],
  ["helin-de-ville.png", "Helin de Ville"],
  ["world-food-programme.png", "World Food Programme"],
  ["carrefour.png", "Carrefour"],
  ["avenue.png", "Avenue"],
  ["cinnabon.png", "Cinnabon"],
  ["ferrero.png", "Ferrero"],
  ["massa-plaza.png", "Massa Plaza"],
  ["grand-mart.png", "GrandMart"],
  ["centrepoint.png", "Centrepoint"],
  ["q-client.png", "Q"],
];

const partnerLogos = [
  ["intercard.png", "Intercard"],
  ["tp-link.png", "TP-Link"],
  ["dahua.png", "Dahua Technology"],
  ["grandstream.png", "Grandstream"],
  ["oracle.png", "Oracle"],
  ["pixelpoint.png", "PAR PixelPoint"],
  ["sensormatic.png", "Sensormatic"],
  ["must.png", "MUST"],
  ["bose.png", "Bose"],
  ["sonoff.png", "SONOFF"],
  ["nedap.png", "Nedap"],
  ["felicity.png", "Felicity"],
  ["epson.png", "Epson"],
  ["growatt.png", "Growatt"],
  ["evolis.png", "Evolis"],
  ["jbl.png", "JBL"],
];

function LogoGrid({ logos, className, columns }) {
  return (
    <ul
      className={`logo-grid ${className}`}
      data-reveal-group="70"
      data-reveal-cycle={columns}
    >
      {logos.map(([filename, name]) => (
        <li key={filename}>
          <img
            src={asset(filename)}
            alt={name}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  );
}

export default function Partners() {
  return (
    <div className="ecosystem">
      <div className="section-wave" aria-hidden="true">
        <img
          src={asset("particle-wave.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <section id="clients" className="container section-pad">
        <div className="framed-heading">
          <h2>Our clients</h2>
        </div>
        <LogoGrid logos={clientLogos} className="client-grid" columns={5} />
      </section>
      <section id="partners" className="container section-pad">
        <div className="framed-heading">
          <h2>Our partners</h2>
          <p className="eyebrow">Technology ecosystem</p>
        </div>
        <LogoGrid logos={partnerLogos} className="partner-grid" columns={4} />
      </section>
    </div>
  );
}

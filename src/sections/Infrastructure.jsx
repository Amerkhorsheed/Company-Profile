import { asset } from "../assets.js";
import { SolutionPanelFrame, SolutionPanelGroup } from "./SolutionPanels.jsx";

const infrastructureStyles = `
.cyber-panel {
  --cyber-edge: max(
    var(--gutter, clamp(22px, 5.8vw, 112px)),
    calc((100% - var(--container, 1550px)) / 2)
  );
  --cyber-gap: clamp(2rem, 5vw, 6rem);
  display: grid;
  grid-template-columns:
    var(--cyber-edge) minmax(0, 1fr) var(--cyber-gap) minmax(0, 1fr)
    var(--cyber-edge);
  align-items: center;
  min-block-size: calc(100vh - var(--header-height, 82px));
  min-block-size: calc(100svh - var(--header-height, 82px));
  scroll-margin-top: var(--header-height, 82px);
  background: #000;
}

.cyber-panel + .cyber-panel {
  border-block-start: 1px solid #17212a;
}

.cyber-panel__copy {
  grid-column: 4;
  grid-row: 1;
  justify-self: end;
  inline-size: 100%;
  max-inline-size: 40rem;
  min-inline-size: 0;
  padding-block: clamp(3rem, 6vw, 7rem);
}

.cyber-panel--art-right .cyber-panel__copy {
  grid-column: 2;
  justify-self: start;
}

.cyber-panel__copy .framed-heading :is(h2, h3) {
  font-size: clamp(2.15rem, 3.2vw, 4rem);
  line-height: 1.1;
  letter-spacing: -0.039em;
  overflow-wrap: anywhere;
}

.cyber-panel__copy .framed-heading :is(h2, h3) span {
  color: var(--accent-border, #2b6cdf);
}

.cyber-panel__body {
  display: grid;
  gap: 0.8rem;
  margin-block-start: clamp(1.35rem, 2.55vw, 3rem);
  color: var(--muted);
  font-size: clamp(1rem, 1.3vw, 1.35rem);
}

.cyber-panel__items {
  display: grid;
  gap: 0.7rem;
}

.cyber-panel__items strong {
  color: var(--white);
}

.cyber-panel__link {
  display: inline-block;
  margin-block-start: 0.85rem;
}

.cyber-panel__art {
  position: relative;
  grid-column: 1 / 3;
  grid-row: 1;
  align-self: stretch;
  min-inline-size: 0;
  overflow: hidden;
  container-type: size;
}

.cyber-panel--art-right .cyber-panel__art {
  grid-column: 4 / -1;
}

.cyber-panel__collage {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-start: 0;
  /* Fit the visible illustration. Only unpainted artboard space can overhang. */
  inline-size: min(128cqw, calc(100cqh * 16 / 9));
  block-size: auto;
  aspect-ratio: 16 / 9;
  max-inline-size: none;
  object-fit: contain;
  transform: translateY(-50%);
}

.cyber-panel--art-right .cyber-panel__collage {
  inset-inline: auto 0;
}

.cyber-panel__collage--mirror {
  transform: translateY(-50%) scaleX(-1);
}

.cyber-panel__inset {
  position: absolute;
  inset: auto auto 9% 8%;
  inline-size: clamp(7rem, 32%, 20rem);
  block-size: auto;
  max-inline-size: 70%;
}

`;

const panels = [
  {
    id: "cyber-overview",
    label: "Cyber Solutions",
    title: "Secure systems.",
    accent: "Clearer operations",
    image: "cybersecurity.png",
    mirror: true,
    description:
      "We design, deploy, and maintain secure networks, data centers, and cybersecurity systems to keep your operations connected and reliable.",
    callout: {
      title: "IT Support & Outsourcing",
      description:
        "We support your software and hardware through one point of contact. Our engineers work alongside your IT team and can take on device monitoring, maintenance, and troubleshooting.",
    },
    capabilities: "Data centers · Networks · Cybersecurity · IT support",
  },
  {
    id: "network-systems",
    label: "Network systems",
    title: "Networks that keep",
    accent: "everything connected",
    image: "network-systems.png",
    description:
      "We design reliable network infrastructures that keep information, devices, and teams connected. From structured cabling and local networks to wide-area connectivity and network management, we build secure, scalable foundations that support daily operations and future growth.",
    supporting: "Stable connectivity. Clearer communication. Stronger operations.",
    capabilities: "Network design · Cabling · Management · Monitoring",
  },
  {
    id: "data-centers",
    label: "Data center infrastructure",
    title: "Reliable infrastructure.",
    accent: "Secure by design",
    image: "data-centers.png",
    description:
      "We build reliable data center infrastructure that supports secure, stable, and efficient business operations. By integrating networking, cybersecurity, and IT infrastructure, we help businesses maintain dependable connectivity and protect their critical digital systems.",
    supporting:
      "From infrastructure planning to implementation and support, we deliver integrated solutions built for long-term reliability.",
    capabilities: "Data center design · Network infrastructure · Security",
  },
  {
    id: "facility-systems",
    label: "Integrated facility systems",
    title: "Smarter access.",
    accent: "Connected facilities",
    image: "facility-systems.png",
    items: [
      {
        label: "Access control and attendance",
        description:
          "Card readers, fingerprint and face recognition, door and elevator access, and employee time tracking.",
      },
      {
        label: "Entrance, parking and screening",
        description:
          "Pedestrian gates, vehicle barriers, plate recognition, parking systems, metal detectors and X-ray screening.",
      },
      {
        label: "Surveillance and video intercom",
        description: "IP cameras, video recording and monitoring, and intercoms for entrances.",
      },
      {
        label: "Smart locks and management software",
        description:
          "Connected locks for hotels, apartments and homes, plus cloud and on-site software for access, attendance and device management.",
      },
      {
        label: "Retail and interactive systems",
        description:
          "POS terminals, barcode scanners, receipt printers, interactive displays and retail anti-theft systems.",
      },
    ],
  },
  {
    id: "access-control",
    label: "Access & perimeter security",
    title: "Secure entry.",
    accent: "Controlled movement",
    image: "perimeter-security.png",
    description:
      "Techno Solutions integrates physical access systems for buildings, parking areas and restricted sites.",
    items: [
      { label: "Pedestrian access", description: "Speed gates, turnstiles and security doors." },
      {
        label: "Vehicle and parking access",
        description: "Boom barriers at vehicle entrances and exits.",
      },
      {
        label: "Perimeter security",
        description: "Retractable bollards and road blockers for restricted lanes.",
      },
    ],
  },
  {
    id: "point-of-sale",
    label: "Point of sale & redemption",
    title: "Connected checkout.",
    accent: "Simpler redemption",
    image: "point-of-sale.png",
    description:
      "Techno Solutions implements Odoo POS for shops and restaurants, connecting checkout with inventory and accounting.",
    supporting:
      "Intercard’s POS tools let entertainment venues sell and top up play cards, check balances, and redeem points for prizes.",
    capabilities: "Checkout · Inventory · Play-card top-ups · Prize redemption",
    link: {
      label: "Explore Intercard POS & Redemption",
      href: "https://www.intercardinc.com/products/pos-redemption/",
    },
  },
  {
    id: "cashless-readers",
    label: "Intercard cashless readers",
    title: "Cashless play.",
    accent: "Simpler operations.",
    image: "cashless-arcade.png",
    mirror: true,
    inset: "intercard-omniray.png",
    description:
      "Techno Solutions integrates Intercard readers with arcade machines so entertainment venues can offer cashless play using RFID cards.",
    supporting:
      "A digital queue lets guests join the line and helps staff see who’s next at each attraction.",
    capabilities: "RFID play cards · Cashless play · Digital queues",
    link: {
      label: "Explore Intercard’s OmniRay readers",
      href: "https://www.intercardinc.com/products/omniray-readers/",
    },
  },
  {
    id: "queue-management",
    label: "Queue management system",
    title: "Digital queues.",
    accent: "Smoother guest flow",
    image: "queue-management.png",
    description:
      "Techno Solutions helps venues manage guest queues digitally. Guests check in to join the queue, and staff can see who’s waiting and call the next guest to the right service point.",
    capabilities: "Digital check-in · Queue monitoring · Guest calling",
  },
];

function CyberPanel({ panel, index, disclosure }) {
  const {
    id,
    label,
    title,
    accent,
    image,
    mirror,
    inset,
    description,
    supporting,
    callout,
    items,
    capabilities,
    link,
  } = panel;

  const Heading = index === 0 ? "h2" : "h3";
  const side = index % 2 === 0 ? "left" : "right";
  const headingId = `${id}-title`;

  return (
    <SolutionPanelFrame
      id={id}
      className={`cyber-panel cyber-panel--art-${side}`}
      label={label}
      {...disclosure}
    >
      <div className="cyber-panel__copy" data-reveal="">
        <div className="framed-heading">
          <Heading id={headingId}>
            {title}
            <br />
            <span>{accent}</span>
          </Heading>
          <p className="eyebrow">{label}</p>
        </div>

        <div className="cyber-panel__body">
          {description && <p>{description}</p>}
          {supporting && <p>{supporting}</p>}
          {callout && (
            <div className="service-callout">
              <h3>{callout.title}</h3>
              <p>{callout.description}</p>
            </div>
          )}
          {items && (
            <ul className="cyber-panel__items">
              {items.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.description}
                </li>
              ))}
            </ul>
          )}
        </div>

        {capabilities && <p className="capabilities">{capabilities}</p>}
        {link && (
          <a className="text-link cyber-panel__link" href={link.href}>
            {link.label}{" "}
            <span className="arrow arrow--up-right" aria-hidden="true"></span>
          </a>
        )}
      </div>

      <div className="cyber-panel__art" aria-hidden="true">
        <img
          className={`cyber-panel__collage${mirror ? " cyber-panel__collage--mirror" : ""}`}
          src={asset(image)}
          alt=""
          loading="lazy"
          decoding="async"
        />
        {inset && (
          <img
            className="cyber-panel__inset"
            src={asset(inset)}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </SolutionPanelFrame>
  );
}

export default function Infrastructure() {
  return (
    <SolutionPanelGroup
      id="cyber"
      label="Cyber Solutions"
      theme="cyber"
      panels={panels}
      styles={infrastructureStyles}
      renderPanel={(panel, index, disclosure) => (
        <CyberPanel key={panel.id} panel={panel} index={index} disclosure={disclosure} />
      )}
    />
  );
}

import { asset } from "../assets.js";
import SolutionPanels from "./SolutionPanels.jsx";

const layers = [
  ["base", "svg"],
  ["accent", "svg"],
  ["equipment", "png"],
  ["upper", "png"],
  ["main", "png"],
  ["inset", "png"],
  ["lower", "png"],
];

function PowerArtwork({ name, side, variant = "" }) {
  return (
    <div className={`power-art power-art--${side}${variant ? ` power-art--${variant}` : ""}`}>
      {layers.map(([layer, format]) => (
        <img
          key={layer}
          className={`power-${layer}`}
          src={asset(`${name}-${layer}.${format}`)}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}

const panels = [
  {
    id: "power-overview",
    label: "Power Solutions",
    title: "Powering progress.",
    accent: "Built for tomorrow",
    artwork: <PowerArtwork name="power-overview" side="left" variant="686" />,
    paragraphs: [
      "We deliver integrated energy solutions designed to support efficient, reliable, and sustainable operations. From solar installations and advanced inverters to electrical systems and alternative energy solutions, we bring modern technologies together to meet evolving energy needs.",
      "From planning to implementation, we provide practical energy solutions tailored to each project’s requirements.",
    ],
    capabilities:
      "Solar energy · Electrical systems · Advanced inverters · Energy management",
  },
  {
    id: "solar",
    label: "Solar energy & advanced inverters",
    title: "Smarter solar.",
    accent: "Better energy performance",
    artwork: <PowerArtwork name="solar" side="right" variant="711" />,
    paragraphs: [
      "We deliver modern solar energy solutions designed to improve energy efficiency, reliability, and long-term performance. By combining professional solar installations with advanced inverter technologies, we help businesses optimize energy use and support more sustainable operations.",
      "From system planning and installation to integration and support, we provide tailored solar solutions built around your energy needs.",
    ],
    capabilities:
      "Solar installations · Advanced inverters · Energy efficiency · System integration",
  },
  {
    id: "electrical",
    label: "Electrical & energy systems",
    title: "Intelligent energy.",
    accent: "Reliable operations",
    artwork: <PowerArtwork name="electrical" side="left" variant="736" />,
    paragraphs: [
      "We deliver integrated electrical and energy management solutions designed to enhance operational efficiency, optimize power usage, and ensure reliable performance. By combining modern electrical technologies with intelligent energy management systems, we help businesses maintain stable operations and support long-term sustainability.",
      "From electrical system planning and integration to energy optimization and ongoing support, we provide tailored solutions built around your operational needs.",
    ],
    capabilities:
      "Electrical systems · Power distribution · Energy management · Power optimization · System integration · PLC-based control",
  },
];

export default function Energy() {
  return (
    <SolutionPanels
      id="power"
      label="Power Solutions"
      theme="power"
      firstSide="left"
      panels={panels}
    />
  );
}

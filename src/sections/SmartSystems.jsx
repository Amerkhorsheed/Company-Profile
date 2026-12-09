import { asset } from "../assets.js";
import SolutionPanels from "./SolutionPanels.jsx";

const dmxStyles = `
.dmx-panel-art {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.dmx-panel-art__base {
  position: absolute;
  inset: -0.238% auto auto 0;
  width: 100%;
  height: 100.053%;
  object-fit: cover;
}

.dmx-panel-art__night-sky {
  position: absolute;
  inset: 15.926% auto auto 45.052%;
  width: 46.51%;
  height: 82.685%;
  isolation: isolate;
  background: #050a12;
  mask: var(--dmx-mask) 0 0 / 100% 100% no-repeat;
}

.dmx-panel-art__night-sky img {
  position: absolute;
  inset: 4.479% auto auto 25.858%;
  width: 56.907%;
  height: 96.528%;
  object-fit: cover;
  mix-blend-mode: screen;
}
`;

function DmxArtwork() {
  return (
    <div className="dmx-panel-art">
      <style>{dmxStyles}</style>
      <img
        className="dmx-panel-art__base"
        src={asset("dmx-lighting.png")}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div
        className="dmx-panel-art__night-sky"
        style={{ "--dmx-mask": `url("${asset("dmx-night-sky-mask.svg")}")` }}
      >
        <img
          src={asset("burj-khalifa-lighting.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

const panels = [
  {
    id: "smart-overview",
    label: "Smart Solutions",
    title: "Intelligent spaces.",
    accent: "Effortless control",
    image: "smart-building.png",
    sourceSide: "right",
    paragraphs: [
      "We connect lighting, HVAC and smart devices in one system so teams can manage comfort, automate routines and monitor energy use from a central interface.",
      "From planning and integration to setup and support, we tailor controls to the way each building operates.",
    ],
    callout: {
      title: "Smart Home",
      description:
        "Control motorized curtains and home audio from an app. We offer wired and wireless options for new builds and existing homes.",
    },
    capabilities: "Building automation · HVAC control · Energy monitoring · Smart homes",
  },
  {
    id: "smart-monitoring",
    label: "Smart monitoring and control systems",
    title: "See what’s happening.",
    accent: "Respond with confidence",
    image: "smart-monitoring.png",
    sourceSide: "right",
    paragraphs: [
      "We bring monitoring and control into a single interface so teams can see which systems are running, spot alerts, and adjust settings from one place. A clear view of equipment status and operating conditions helps operators identify changes early and decide where to act.",
      "From connecting sensors and equipment to configuring dashboards and alerts, we tailor each solution to the way your facility operates.",
    ],
    capabilities:
      "System monitoring · Centralized control · Alerts · Operational visibility",
  },
  {
    id: "dmx-lighting",
    label: "DMX lighting control",
    title: "Lighting in sync.",
    accent: "Scenes on cue",
    artwork: <DmxArtwork />,
    paragraphs: [
      "Techno Solutions integrates DMX lighting control for façades, stages and fountains. We program scenes and coordinate brightness, color and timing across connected fixtures.",
      "Preset scenes let operators switch between everyday lighting and special events across connected fixtures.",
      "Lighting references: Marina Bay Sands, Burj Khalifa, Dubai Fountain, and stage lighting.",
    ],
    capabilities: "Scene programming · Dimming & color control · Synchronized cues",
  },
  {
    id: "smart-fountains",
    label: "Interactive smart fountains",
    title: "Water in motion.",
    accent: "Spaces that engage",
    image: "smart-fountains.png",
    sourceSide: "right",
    paragraphs: [
      "We design interactive fountains that synchronize water jets with lighting and sound. Custom-programmed sequences respond to sound and visitor movement, creating a water feature that changes as people engage with the space.",
      "From designing the fountain to complement its surroundings to integrating smart controls and selecting durable materials, we tailor each installation to the project and engineer it for lasting performance.",
    ],
    capabilities:
      "Fountain design · Water & light synchronization · Interactive programming",
  },
];

export default function SmartSystems() {
  return (
    <SolutionPanels
      id="smart"
      label="Smart Solutions"
      theme="smart"
      firstSide="right"
      panels={panels}
    />
  );
}

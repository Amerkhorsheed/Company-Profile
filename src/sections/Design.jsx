import SolutionPanels from "./SolutionPanels.jsx";

const panels = [
  {
    id: "graphic-overview",
    label: "Graphic Solutions",
    title: "Creative identities",
    accent: "built to stand out",
    image: "graphic-solutions.png",
    sourceSide: "left",
    paragraphs: [
      "We design brand identities, logos, and print materials that make your business recognizable across formats.",
      "One team handles creative direction, design, and final delivery.",
    ],
    callout: {
      title: "Graphic & Video",
      description:
        "We design ads for digital campaigns and create promotional videos that showcase your brand, products, and services.",
    },
    capabilities: "Brand identity · Print · Digital ad design · Video",
  },
  {
    id: "brand-identity",
    label: "Brand identity",
    title: "An identity people recognize.",
    accent: "A system your team can use",
    image: "brand-identity.png",
    sourceSide: "left",
    paragraphs: [
      "We start by understanding your brand’s values, mission, and audience. We translate that into a distinctive logo, color palette, and typography that work together across formats.",
      "We deliver brand guidelines that show your team how to apply the identity consistently, from business cards to large-format signage.",
    ],
    capabilities: "Logo design · Color palette · Typography · Brand guidelines",
  },
];

export default function Design() {
  return (
    <SolutionPanels
      id="graphic"
      label="Graphic Solutions"
      theme="graphic"
      firstSide="right"
      panels={panels}
    />
  );
}

import SolutionPanels from "./SolutionPanels.jsx";

const panels = [
  {
    id: "strato-overview",
    label: "Strato Solutions",
    title: "Software that works",
    accent: "around your business.",
    image: "strato-software.png",
    sourceSide: "left",
    paragraphs: [
      "We build websites, applications, and ERP systems around your workflows, with UI/UX design, integration, and ongoing support.",
    ],
    callout: {
      title: "Desktop & Mobile Applications",
      description:
        "Desktop apps support internal workflows. With iOS and Android apps, customers can browse products and place orders.",
    },
    capabilities: "Web development · Desktop & mobile apps · UI/UX · ERP",
  },
  {
    id: "market-focus",
    label: "Market focus",
    title: "Technology that fits",
    accent: "the way industries work.",
    image: "market-focus.png",
    sourceSide: "right",
    paragraphs: [
      "We design connected systems for offices, retail and shopping centers, hospitality, manufacturing, transport and logistics, government, education, healthcare, and real estate.",
      "We also serve financial services, telecommunications, media and technology, and energy and utilities.",
    ],
  },
  {
    id: "web-development",
    label: "Websites & web applications",
    title: "A digital presence",
    accent: "built to perform",
    image: "web-applications.png",
    sourceSide: "right",
    paragraphs: [
      "We build responsive websites and web applications that fit the way your business works. We connect them to the systems you already use, then test the experience before launch.",
      "Clear structure. Better experience. Stronger first impressions.",
    ],
    capabilities: "Planning · Development · Integration · Testing & launch",
  },
  {
    id: "ux-design",
    label: "UI/UX & product design",
    title: "Clearer user journeys.",
    accent: "Intuitive interfaces",
    image: "product-design.png",
    sourceSide: "left",
    paragraphs: [
      "We design clear user journeys and intuitive interfaces for websites and applications, so people can complete everyday tasks with fewer steps.",
      "Example workflow: Select a service → Review details → Submit request.",
    ],
    capabilities: "User journeys · Screen flows · Interface design",
  },
];

export default function Software() {
  return (
    <SolutionPanels
      id="strato"
      label="Strato Solutions"
      theme="strato"
      firstSide="right"
      panels={panels}
    />
  );
}

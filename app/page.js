import CtaBand from "../src/components/CtaBand/CtaBand.jsx";
import PageTransition from "../src/components/PageTransition/PageTransition.jsx";
import pageMetadata from "../src/lib/seo/pageMetadata.js";
import ClientStrip from "../src/sections/home/ClientStrip.jsx";
import HomeHero from "../src/sections/home/HomeHero.jsx";
import HowWeWork from "../src/sections/shared/HowWeWork.jsx";
import OdooTeaser from "../src/sections/home/OdooTeaser.jsx";
import SolutionsBento from "../src/sections/home/SolutionsBento.jsx";
import WhyTechno from "../src/sections/shared/WhyTechno.jsx";

export const metadata = {
  ...pageMetadata({ path: "/" }),
  title: { absolute: "Techno Solutions | Connected technology" },
};

export default function HomePage() {
  return (
    <PageTransition>
      <HomeHero />
      <ClientStrip />
      <SolutionsBento />
      <WhyTechno />
      <OdooTeaser />
      <HowWeWork />
      <CtaBand />
    </PageTransition>
  );
}

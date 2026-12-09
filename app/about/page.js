import CtaBand from "../../src/components/CtaBand/CtaBand.jsx";
import PageHero from "../../src/components/PageHero/PageHero.jsx";
import PageTransition from "../../src/components/PageTransition/PageTransition.jsx";
import { legacy } from "../../src/content/company.js";
import pageMetadata from "../../src/lib/seo/pageMetadata.js";
import Locations from "../../src/sections/shared/Locations.jsx";
import MissionVision from "../../src/sections/about/MissionVision.jsx";
import HowWeWork from "../../src/sections/shared/HowWeWork.jsx";
import WhyTechno from "../../src/sections/shared/WhyTechno.jsx";

export const metadata = pageMetadata({
  title: "About",
  description: legacy,
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        trail={[{ href: "/", label: "Home" }, { label: "About" }]}
        title="Technology with purpose."
        accent="Since 2018"
        lead={legacy}
      />
      <MissionVision />
      <WhyTechno />
      <HowWeWork />
      <Locations />
      <CtaBand />
    </PageTransition>
  );
}

import CtaBand from "../../src/components/CtaBand/CtaBand.jsx";
import PageHero from "../../src/components/PageHero/PageHero.jsx";
import PageTransition from "../../src/components/PageTransition/PageTransition.jsx";
import pageMetadata from "../../src/lib/seo/pageMetadata.js";
import Industries from "../../src/sections/solutions/Industries.jsx";
import SolutionRows from "../../src/sections/solutions/SolutionRows.jsx";

export const metadata = pageMetadata({
  title: "Solutions",
  description:
    "Software and ERP, cybersecurity and infrastructure, solar and electrical energy, smart buildings, and brand design — five disciplines from one integrated team.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <PageTransition>
      <PageHero
        trail={[{ href: "/", label: "Home" }, { label: "Solutions" }]}
        title="Five disciplines."
        accent="One connected system"
        lead="Techno Solutions brings software, energy, cybersecurity, smart systems, and design together through one integrated team."
      />
      <SolutionRows />
      <Industries />
      <CtaBand />
    </PageTransition>
  );
}

import CtaBand from "../../src/components/CtaBand/CtaBand.jsx";
import PageHero from "../../src/components/PageHero/PageHero.jsx";
import PageTransition from "../../src/components/PageTransition/PageTransition.jsx";
import { clients, technologyPartners } from "../../src/content/partners.js";
import pageMetadata from "../../src/lib/seo/pageMetadata.js";
import Ecosystem from "../../src/sections/shared/Ecosystem.jsx";
import LogoWall from "../../src/sections/partners/LogoWall.jsx";
import OdooPartnerships from "../../src/sections/shared/OdooPartnerships.jsx";

export const metadata = pageMetadata({
  title: "Partners & clients",
  description:
    "Official Odoo Partner with EJAF Technology, an Odoo Gold Partner in Iraq, working with technology partners including Oracle, Dahua, TP-Link and Intercard.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <PageTransition>
      <PageHero
        trail={[{ href: "/", label: "Home" }, { label: "Partners" }]}
        title="Our partners."
        accent="Technology ecosystem"
        lead="We implement Odoo as an official partner and work with established technology brands, so every system we deliver is built on platforms you can rely on."
      />
      <OdooPartnerships />
      <Ecosystem />
      <LogoWall
        id="technology-partners"
        kicker="Technology ecosystem"
        title="Our partners"
        intro="Hardware and software brands we install, integrate and support."
        logos={technologyPartners}
      />
      <LogoWall id="clients" kicker="Who we work with" title="Our clients" logos={clients} className="theme-mist" />
      <CtaBand />
    </PageTransition>
  );
}

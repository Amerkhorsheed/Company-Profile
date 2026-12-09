import PageInteractions from "../src/PageInteractions.jsx";
import SiteHeader from "../src/sections/SiteHeader.jsx";
import Hero from "../src/sections/Hero.jsx";
import Contents from "../src/sections/Contents.jsx";
import About from "../src/sections/About.jsx";
import Solutions from "../src/sections/Solutions.jsx";
import WhyTechno from "../src/sections/WhyTechno.jsx";
import Process from "../src/sections/Process.jsx";
import ServiceDetails from "../src/sections/ServiceDetails.jsx";
import Partners from "../src/sections/Partners.jsx";
import ContactFooter from "../src/sections/ContactFooter.jsx";

export default function Home() {
  return (
    <PageInteractions>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Contents />
        <About />
        <Solutions />
        <WhyTechno />
        <Process />
        <ServiceDetails />
        <Partners />
      </main>
      <ContactFooter />
    </PageInteractions>
  );
}

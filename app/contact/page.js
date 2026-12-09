import PageHero from "../../src/components/PageHero/PageHero.jsx";
import PageTransition from "../../src/components/PageTransition/PageTransition.jsx";
import pageMetadata from "../../src/lib/seo/pageMetadata.js";
import Locations from "../../src/sections/shared/Locations.jsx";
import ContactBody from "../../src/sections/contact/ContactBody.jsx";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Talk to Techno Solutions about software, ERP, cybersecurity, energy, smart systems or design. Reach us by WhatsApp, email or at our Damascus office.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        trail={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        title="Let’s talk about"
        accent="your project."
        lead="Tell us what you are planning. One team will come back to you across software, energy, security, smart systems and design."
      />
      <ContactBody />
      <Locations />
    </PageTransition>
  );
}

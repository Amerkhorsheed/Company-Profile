import { asset } from "../assets.js";

export default function ContactFooter() {
  return (
    <footer id="contact" className="contact section-pad">
      <div className="section-wave contact-wave" aria-hidden="true">
        <img
          src={asset("particle-wave.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="container contact-layout">
        <div>
          <a
            className="footer-brand"
            href="#top"
            aria-label="Techno Solutions home"
          >
            <img
              src={asset("contact-techno-logo.svg")}
              alt="Techno Solutions"
              loading="lazy"
              decoding="async"
            />
          </a>
          <h2>
            Let’s talk about
            <br />
            <span>your project.</span>
          </h2>
          <p>Tell us what you’re building and where you need support.</p>
          <address className="contact-links">
            <div>
              <a
                className="text-link"
                href="https://technosolutions.sy/en/contact"
              >
                technosolutions.sy/en/contact{" "}
                <span
                  className="arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
              <a href="https://wa.me/963949612992">
                +963 949 612 992 <span className="sr-only">on WhatsApp</span>
              </a>
            </div>
            <div>
              <a href="mailto:info@technosolutions.sy">
                info@technosolutions.sy
              </a>
              <a href="https://www.google.com/maps/search/?api=1&amp;query=Sangaqdar%2C%20Damascus%2C%20Syria">
                Sangaqdar, Damascus, Syria
              </a>
            </div>
          </address>
          <p className="eyebrow">Damascus · Dubai · Baghdad</p>
        </div>
        <a className="contact-qr" href="https://technosolutions.sy/en/contact">
          <img
            src={asset("contact-qr.svg")}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <span className="eyebrow">Scan to contact</span>
        </a>
      </div>
    </footer>
  );
}

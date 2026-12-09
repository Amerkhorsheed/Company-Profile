import { asset } from "../assets.js";

export default function Solutions() {
  return (
    <section id="solutions" className="solutions section-pad">
      <div className="section-wave solutions-wave" aria-hidden="true">
        <img
          src={asset("particle-wave.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="container solutions-layout">
        <div className="framed-heading">
          <h2>
            Five disciplines.
            <br />
            <span>One connected system</span>
          </h2>
          <p className="eyebrow">02 / Our solutions</p>
        </div>
        <div className="solution-grid">
          <a className="solution-card theme-strato" href="#strato">
            <span className="solution-number">01</span>
            <span
              className="solution-arrow arrow arrow--up-right"
              aria-hidden="true"
            ></span>
            <h3>Strato Solutions</h3>
            <p className="solution-category">Digital systems &amp; software</p>
            <p>
              ERP systems, custom websites and application development.
              Integrated digital platforms tailored to each business’s needs.
            </p>{" "}
          </a>
          <a className="solution-card theme-cyber" href="#cyber">
            <span className="solution-number">02</span>
            <span
              className="solution-arrow arrow arrow--up-right"
              aria-hidden="true"
            ></span>
            <h3>Cyber Solutions</h3>
            <p className="solution-category">Infrastructure &amp; security</p>
            <p>
              Cybersecurity, networking and data-center infrastructure with
              advanced IT protection, built for secure, stable operations.
            </p>{" "}
          </a>
          <a className="solution-card theme-power" href="#power">
            <span className="solution-number">03</span>
            <span
              className="solution-arrow arrow arrow--up-right"
              aria-hidden="true"
            ></span>
            <h3>Power Solutions</h3>
            <p className="solution-category">
              Solar · Electrical · Alternative energy
            </p>
            <p>
              Solar installations, advanced inverters and energy management
              systems. Professional solutions across solar, electrical and
              alternative energy.
            </p>{" "}
          </a>
          <a className="solution-card theme-smart" href="#smart">
            <span className="solution-number">04</span>
            <span
              className="solution-arrow arrow arrow--up-right"
              aria-hidden="true"
            ></span>
            <h3>Smart Solutions</h3>
            <p className="solution-category">Interactive technology</p>
            <p>
              Building automation, central monitoring and interactive smart
              fountains.
            </p>{" "}
          </a>
          <a className="solution-card theme-graphic" href="#graphic">
            <span className="solution-number">05</span>
            <span
              className="solution-arrow arrow arrow--up-right"
              aria-hidden="true"
            ></span>
            <h3>Graphic Solutions</h3>
            <p className="solution-category">
              Brand identity · Marketing campaigns
            </p>
            <p>Logo design, print and digital assets.</p>
          </a>
        </div>
      </div>
    </section>
  );
}

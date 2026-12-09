import { asset } from "../assets.js";

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container about-layout">
        <div className="about-copy">
          <div className="framed-heading">
            <h2>Technology with purpose.</h2>
            <p className="eyebrow">01 / About us</p>
          </div>
          <div className="about-statements">
            <h3>Our mission</h3>
            <p>
              Integrate software, energy, security, smart systems and design to
              simplify operations and improve efficiency.
            </p>
            <h3>Our vision</h3>
            <p>Make reliable technology accessible for sustainable growth.</p>
            <p className="about-legacy">
              Founded in Damascus in 2018, Techno Solutions partners with EJAF
              Technology, building on regional experience in Iraq and Dubai.
            </p>
            <p className="eyebrow">
              Innovation · Reliability · Functional beauty
            </p>
          </div>
          <dl className="proof-points">
            <div>
              <dt>Projects completed</dt>
              <dd>1,900+</dd>
            </div>
            <div>
              <dt>Happy clients</dt>
              <dd>800+</dd>
            </div>
            <div>
              <dt>Countries</dt>
              <dd>6</dd>
            </div>
          </dl>
        </div>
        <div className="about-visuals" aria-hidden="true">
          <div className="about-card identity-card">
            <span>01 / Identity</span>
            <strong>About Techno</strong>
          </div>
          <div className="about-card globe-card">
            <span>Connected globe</span>
            <img
              src={asset("connected-globe.png")}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span>Networked · Integrated</span>
          </div>
          <div className="about-card wave-card">
            <span>Connected globe</span>
            <img
              src={asset("particle-wave.png")}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span>Networked · Integrated</span>
          </div>
        </div>
      </div>
    </section>
  );
}

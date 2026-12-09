import { asset } from "../assets.js";

export default function Contents() {
  return (
    <section id="contents" className="contents section-pad">
      <div className="contents-wave" aria-hidden="true">
        <img
          src={asset("contents-wave.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="container contents-layout">
        <div>
          <p className="eyebrow">Company profile 2026</p>
          <h2>
            Table of
            <br /> <span>Contents</span>
          </h2>
          <p>Explore the key sections of our company profile and solutions.</p>
        </div>
        <nav className="toc" aria-label="Profile contents">
          <ol>
            <li>
              <a href="#about">
                <span className="toc-number">01</span>
                <span className="toc-copy">
                  <strong>Company overview</strong>
                  <span>Identity, expertise &amp; partnerships</span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
            <li>
              <a href="#strato">
                <span className="toc-number">02</span>
                <span className="toc-copy">
                  <strong>Strato Solutions</strong>
                  <span>Digital systems &amp; software</span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
            <li>
              <a href="#cyber">
                <span className="toc-number">03</span>
                <span className="toc-copy">
                  <strong>Cyber Solutions</strong>
                  <span>Cybersecurity, networks &amp; infrastructure</span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
            <li>
              <a href="#power">
                <span className="toc-number">04</span>
                <span className="toc-copy">
                  <strong>Power Solutions</strong>
                  <span>Solar, electrical &amp; energy management</span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
            <li>
              <a href="#smart">
                <span className="toc-number">05</span>
                <span className="toc-copy">
                  <strong>Smart Solutions</strong>
                  <span>
                    Automation, monitoring &amp; interactive technology
                  </span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
            <li>
              <a href="#graphic">
                <span className="toc-number">06</span>
                <span className="toc-copy">
                  <strong>Graphic Solutions</strong>
                  <span>Brand identity, print &amp; digital design</span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
            <li>
              <a href="#clients">
                <span className="toc-number">07</span>
                <span className="toc-copy">
                  <strong>Clients, partners &amp; contact</strong>
                  <span>
                    Clients, technology partners &amp; contact information
                  </span>
                </span>
                <span
                  className="toc-arrow arrow arrow--up-right"
                  aria-hidden="true"
                ></span>
              </a>
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}

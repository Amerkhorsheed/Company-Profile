import { asset } from "../assets.js";

export default function Process() {
  return (
    <section id="process" className="process section-pad">
      <div className="container">
        <div className="framed-heading">
          <h2>From vision to execution</h2>
          <p className="eyebrow">04 / How we work</p>
        </div>
        <ol className="process-list">
          <li>
            <span className="process-number">01</span>
            <span className="process-icon">
              <img
                src={asset("process-ring.svg")}
                alt=""
                className="process-ring"
                loading="lazy"
                decoding="async"
              />
              <img
                src={asset("process-step-1.svg")}
                alt=""
                className="process-symbol"
                loading="lazy"
                decoding="async"
              />
            </span>
            <img
              src={asset("process-connector.svg")}
              alt=""
              className="process-connector"
              loading="lazy"
              decoding="async"
            />
            <h3>Discover</h3>
            <p>Understanding your business needs and challenges.</p>
          </li>
          <li>
            <span className="process-number">02</span>
            <span className="process-icon">
              <img
                src={asset("process-ring.svg")}
                alt=""
                className="process-ring"
                loading="lazy"
                decoding="async"
              />
              <img
                src={asset("process-step-2.svg")}
                alt=""
                className="process-symbol"
                loading="lazy"
                decoding="async"
              />
            </span>
            <img
              src={asset("process-connector.svg")}
              alt=""
              className="process-connector"
              loading="lazy"
              decoding="async"
            />
            <h3>Strategize</h3>
            <p>Shaping a clear roadmap and the right solution.</p>
          </li>
          <li>
            <span className="process-number">03</span>
            <span className="process-icon">
              <img
                src={asset("process-ring.svg")}
                alt=""
                className="process-ring"
                loading="lazy"
                decoding="async"
              />
              <img
                src={asset("process-step-3.svg")}
                alt=""
                className="process-symbol"
                loading="lazy"
                decoding="async"
              />
            </span>
            <img
              src={asset("process-connector.svg")}
              alt=""
              className="process-connector"
              loading="lazy"
              decoding="async"
            />
            <h3>Deliver</h3>
            <p>Putting plans into action with one coordinated team.</p>
          </li>
          <li>
            <span className="process-number">04</span>
            <span className="process-icon">
              <img
                src={asset("process-ring.svg")}
                alt=""
                className="process-ring"
                loading="lazy"
                decoding="async"
              />
              <img
                src={asset("process-step-4.svg")}
                alt=""
                className="process-symbol"
                loading="lazy"
                decoding="async"
              />
            </span>
            <h3>Support &amp; Evolve</h3>
            <p>Supporting performance as your business grows.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

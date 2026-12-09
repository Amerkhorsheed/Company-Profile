import { asset } from "../assets.js";

const whyTechnoStyles = `
.why-techno .why-techno__wave {
  position: absolute;
  inset: 0 auto auto 50%;
  width: min(100%, 2460px);
  aspect-ratio: 1229 / 615;
  transform: translateX(-50%);
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
  opacity: 0.15;
  filter: blur(5px);
}

.why-techno__wave img {
  position: absolute;
  inset: 0.2% auto auto -24.635%;
  width: 125.781%;
  height: 141.554%;
  max-width: none;
  /* The negative image width in the Figma export represents a mirror. */
  transform: scaleX(-1);
}

.why-techno .framed-heading {
  --heading-frame-inset: 15px;
  margin-inline-start: calc(-1 * var(--heading-frame-inset));
  padding-inline-start: var(--heading-frame-inset);
  text-align: start;
}

.why-techno .section-intro {
  margin-inline: 0;
  padding-inline: 0;
  text-align: start;
}

.why-techno .benefit-grid {
  margin-inline: 0 auto;
  padding-inline-start: 0;
}

.why-techno .benefit-grid > li {
  position: relative;
  isolation: isolate;
}

.why-techno__stroke {
  position: absolute;
  inset: -1px;
  display: block;
  z-index: 1;
  overflow: hidden;
  border-radius: inherit;
  padding: 2px;
  pointer-events: none;
  container-type: size;
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 180ms ease-out;
}

.why-techno__stroke::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(200vw, 200vh);
  width: max(142cqw, 142cqh);
  aspect-ratio: 1;
  transform: translate(-50%, -50%) rotate(0turn);
  background: #04d9b2;
  mask-image: conic-gradient(
    from 90deg,
    #000 0%,
    transparent 2.5%,
    transparent 75%,
    rgb(0 0 0 / 12%) 88%,
    rgb(0 0 0 / 75%) 97%,
    #000 100%
  );
}

@media (hover: hover) and (pointer: fine) {
  .why-techno .benefit-grid > li:hover .why-techno__stroke {
    opacity: 1;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .why-techno .benefit-grid > li:hover .why-techno__stroke::before {
    animation: why-techno-stroke-turn 6s linear infinite;
  }
}

@keyframes why-techno-stroke-turn {
  0%, 0.1666667% {
    transform: translate(-50%, -50%) rotate(0turn);
  }
  24.9583333%, 25.125% {
    transform: translate(-50%, -50%) rotate(0.25turn);
  }
  49.9166667%, 50.0833333% {
    transform: translate(-50%, -50%) rotate(0.5turn);
  }
  74.875%, 75.0416667% {
    transform: translate(-50%, -50%) rotate(0.75turn);
  }
  99.8333333%, 100% {
    transform: translate(-50%, -50%) rotate(1turn);
  }
}

@media (max-width: 760px) {
  .why-techno .why-techno__wave {
    inset-block-start: 12%;
    width: max(100%, 54rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .why-techno__stroke {
    transition: none;
  }
}
`;

const benefits = [
  {
    number: "01",
    title: "Integrated Expertise",
    description: "Five disciplines, seamlessly connected.",
  },
  {
    number: "02",
    title: "One Accountable Partner",
    description: "One team from strategy to delivery.",
  },
  {
    number: "03",
    title: "Tailored Solutions",
    description: "Solutions shaped around your goals.",
  },
  {
    number: "04",
    title: "Reliability & Security",
    description: "Secure systems built for lasting growth.",
  },
];

export default function WhyTechno() {
  return (
    <section
      id="why-techno"
      className="why-techno section-pad"
      aria-labelledby="why-techno-title"
    >
      <style>{whyTechnoStyles}</style>
      <div className="why-techno__wave" aria-hidden="true">
        <img
          src={asset("particle-wave.png")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="container">
        <div className="framed-heading" data-reveal="">
          <h2 id="why-techno-title">
            Better together.
            <br />
            <span>Built to perform</span>
          </h2>
          <p className="eyebrow">03 / What sets us apart</p>
        </div>
        <p className="section-intro" data-reveal="">
          Five disciplines. One accountable team.
          <br />
          Solutions built around your business.
        </p>
        <ol className="benefit-grid" data-reveal-group="90">
          {benefits.map(({ number, title, description }) => (
            <li key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="why-techno__stroke" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

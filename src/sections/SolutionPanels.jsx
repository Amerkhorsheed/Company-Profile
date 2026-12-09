import { useEffect, useState } from "react";
import { asset } from "../assets.js";

const responsivePanelStyles = `
.solution-disclosure__heading {
  display: none;
}

.solution-disclosure__body {
  display: contents;
}

@media (max-width: 860px) {
  .solution-disclosure:is(.solution-panel, .cyber-panel) {
    display: block;
    min-block-size: 0;
  }

  .solution-disclosure :is(.solution-panel__art, .cyber-panel__art) {
    display: none;
  }

  .solution-disclosure :is(.solution-panel__copy, .cyber-panel__copy) {
    inline-size: auto;
    max-inline-size: 42rem;
    margin-inline: var(--gutter, 22px);
    padding-block: clamp(2.5rem, 7vw, 4rem);
  }

  .has-reveal .solution-disclosure :is(.solution-panel__copy, .cyber-panel__copy) {
    opacity: 1;
    translate: none;
  }

  .solution-disclosure__heading {
    display: block;
    margin-inline: var(--gutter, 22px);
  }

  .solution-disclosure__button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    inline-size: 100%;
    min-block-size: 60px;
    padding: 0.875rem 0;
    border: 0;
    background: transparent;
    color: var(--white, #f2f5fa);
    text-align: start;
    font-size: clamp(1rem, 3.8vw, 1.25rem);
    font-weight: 690;
    line-height: 1.35;
    cursor: pointer;
  }

  .solution-disclosure__button[aria-expanded="true"] {
    color: var(--accent, var(--mint, #5ad8c5));
  }

  .solution-disclosure__button[aria-expanded="true"] .detail-indicator::after {
    display: none;
  }

  .solution-disclosure[data-expanded="false"] .solution-disclosure__body {
    display: none;
  }

  .solution-disclosure[data-expanded="true"] :is(.solution-panel__copy, .cyber-panel__copy) {
    padding-block: 0.9rem 2rem;
  }

  .solution-disclosure[data-expanded="true"] .framed-heading h3 {
    font-size: clamp(1.6rem, 5vw, 2.2rem);
  }

  .solution-disclosure[data-expanded="true"] .framed-heading > .eyebrow {
    display: none;
  }
}
`;

const solutionPanelStyles = `
.solution-panel {
  --solution-edge: max(
    var(--gutter, clamp(22px, 5.8vw, 112px)),
    calc((100% - var(--container, 1550px)) / 2)
  );
  --solution-gap: clamp(2rem, 5vw, 6rem);
  display: grid;
  grid-template-columns:
    var(--solution-edge) minmax(0, 1fr) var(--solution-gap) minmax(0, 1fr)
    var(--solution-edge);
  align-items: center;
  min-block-size: calc(100vh - var(--header-height, 82px));
  min-block-size: calc(100svh - var(--header-height, 82px));
  scroll-margin-top: var(--header-height, 82px);
  background: #000;
}

.solution-panel + .solution-panel {
  border-block-start: 1px solid #17212a;
}

.solution-panel__copy {
  grid-column: 4;
  grid-row: 1;
  justify-self: end;
  inline-size: 100%;
  max-inline-size: 40rem;
  min-inline-size: 0;
  padding-block: clamp(3rem, 6vw, 7rem);
}

.solution-panel--art-right .solution-panel__copy {
  grid-column: 2;
  justify-self: start;
}

.solution-panel__copy .framed-heading :is(h2, h3) {
  font-size: clamp(2.15rem, 3.2vw, 4rem);
  line-height: 1.1;
  letter-spacing: -0.039em;
  overflow-wrap: anywhere;
}

.solution-panel__copy .framed-heading :is(h2, h3) span {
  color: var(--accent-border, var(--accent, #5ad8c5));
}

.solution-panel__body {
  display: grid;
  gap: 0.8rem;
  margin-block-start: clamp(1.35rem, 2.55vw, 3rem);
  color: var(--muted);
  font-size: clamp(1rem, 1.3vw, 1.35rem);
}

.solution-panel__art {
  position: relative;
  grid-column: 1 / 3;
  grid-row: 1;
  align-self: stretch;
  min-inline-size: 0;
  overflow: hidden;
  container-type: size;
}

.solution-panel--art-right .solution-panel__art {
  grid-column: 4 / -1;
}

.solution-panel__collage,
.solution-panel__artwork {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-start: 0;
  /* Fit the visible illustration. Only unpainted artboard space can overhang. */
  inline-size: min(128cqw, calc(100cqh * 16 / 9));
  block-size: auto;
  aspect-ratio: 16 / 9;
  max-inline-size: none;
  transform: translateY(-50%);
}

.solution-panel__collage {
  object-fit: contain;
}

.solution-panel--art-right .solution-panel__collage,
.solution-panel--art-right .solution-panel__artwork {
  inset-inline: auto 0;
}

.solution-panel__collage--mirror {
  transform: translateY(-50%) scaleX(-1);
}

.solution-panel__artwork > .power-art {
  width: 100%;
  height: 100%;
}
`;

export function SolutionPanelGroup({ id, label, theme, panels, styles, renderPanel }) {
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    function openLinkedPanel() {
      const target = window.location.hash.slice(1);
      if (panels.slice(1).some((panel) => panel.id === target)) {
        setExpandedId(target);
      }
    }

    openLinkedPanel();
    window.addEventListener("hashchange", openLinkedPanel);
    return () => window.removeEventListener("hashchange", openLinkedPanel);
  }, [panels]);

  return (
    <section id={id} className={`division theme-${theme}`} aria-label={label}>
      <style>{styles + responsivePanelStyles}</style>
      {panels.map((panel, index) => renderPanel(panel, index, {
        expanded: index > 0 ? expandedId === panel.id : undefined,
        toggle: index > 0
          ? () => setExpandedId((current) => current === panel.id ? null : panel.id)
          : undefined,
      }))}
    </section>
  );
}

export function SolutionPanelFrame({ id, className, label, expanded, toggle, children }) {
  return (
    <article
      id={id}
      className={`${className} solution-disclosure`}
      aria-labelledby={`${id}-title`}
      data-expanded={expanded}
    >
      {toggle && (
        <h3 className="solution-disclosure__heading">
          <button
            type="button"
            className="solution-disclosure__button"
            aria-expanded={expanded}
            aria-controls={`${id}-content`}
            onClick={toggle}
          >
            {label}
            <span className="detail-indicator" aria-hidden="true" />
          </button>
        </h3>
      )}
      <div id={`${id}-content`} className="solution-disclosure__body">
        {children}
      </div>
    </article>
  );
}

function SolutionArtwork({ panel, side }) {
  return (
    <div className="solution-panel__art" aria-hidden="true">
      {panel.artwork ? (
        <div className="solution-panel__artwork">{panel.artwork}</div>
      ) : (
        <img
          className={`solution-panel__collage${panel.sourceSide !== side ? " solution-panel__collage--mirror" : ""}`}
          src={asset(panel.image)}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}

function SolutionPanel({ panel, side, overview, disclosure }) {
  const Heading = overview ? "h2" : "h3";
  const headingId = `${panel.id}-title`;
  const [description, ...supportingParagraphs] = panel.paragraphs;

  return (
    <SolutionPanelFrame
      id={panel.id}
      className={`solution-panel solution-panel--art-${side}`}
      label={panel.label}
      {...disclosure}
    >
      <div className="solution-panel__copy" data-reveal="">
        <div className="framed-heading">
          <Heading id={headingId}>
            {panel.title}
            <br />
            <span>{panel.accent}</span>
          </Heading>
          <p className="eyebrow">{panel.label}</p>
        </div>

        <div className="solution-panel__body">
          <p>{description}</p>
          {panel.callout && (
            <div className="service-callout">
              <h3>{panel.callout.title}</h3>
              <p>{panel.callout.description}</p>
            </div>
          )}
          {supportingParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {panel.capabilities && (
          <p className="capabilities">{panel.capabilities}</p>
        )}
      </div>

      <SolutionArtwork panel={panel} side={side} />
    </SolutionPanelFrame>
  );
}

export default function SolutionPanels({ id, label, theme, firstSide, panels }) {
  const oppositeSide = firstSide === "left" ? "right" : "left";

  return (
    <SolutionPanelGroup
      id={id}
      label={label}
      theme={theme}
      panels={panels}
      styles={solutionPanelStyles}
      renderPanel={(panel, index, disclosure) => (
        <SolutionPanel
          key={panel.id}
          panel={panel}
          overview={index === 0}
          side={index % 2 === 0 ? firstSide : oppositeSide}
          disclosure={disclosure}
        />
      )}
    />
  );
}

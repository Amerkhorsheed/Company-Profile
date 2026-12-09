import { Fragment } from "react";
import { asset } from "../assets.js";
import HeroWaveRipple from "./HeroWaveRipple.jsx";

const heading = ["Connected technology.", "Built for real-world growth"];

function HeadingLine({ text }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="hero-heading-word">
        {Array.from(word, (character, position) => (
          <span className="hero-heading-character" key={position}>
            <span className="hero-heading-glyph">{character}</span>
          </span>
        ))}
      </span>
    </Fragment>
  ));
}

function HeroAction({ href, arrow, children }) {
  return (
    <a className="hero-action" href={href}>
      {["left", "right", "top", "bottom"].map((side) => (
        <span
          className={`hero-action__trace hero-action__trace--${side}`}
          key={side}
          aria-hidden="true"
        />
      ))}
      <span className="hero-action__label">
        {children}
        <span className={`arrow arrow--${arrow}`} aria-hidden="true" />
      </span>
    </a>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <img src={asset("atmosphere.svg")} alt="" />
      </div>
      <HeroWaveRipple>
        <img src={asset("hero-particle-wave.webp")} alt="" />
      </HeroWaveRipple>
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title" aria-label={heading.join(" ")}>
            <span aria-hidden="true">
              <HeadingLine text={heading[0]} />
              <br />
              <HeadingLine text={heading[1]} />
            </span>
          </h1>
          <p>
            Techno Solutions brings software, energy, cybersecurity, smart
            systems, and design together through one integrated team.
          </p>
          {/*
            From Uiverse.io by SelfMadeSystem - https://uiverse.io/SelfMadeSystem/evil-seahorse-60
            MIT License, Copyright (c) SelfMadeSystem (SelfMadeSystem)
          */}
          <div className="hero-actions">
            <svg
              className="hero-actions__filter"
              aria-hidden="true"
              focusable="false"
              width="0"
              height="0"
            >
              <filter
                id="techno-hero-action-opacity"
                width="3000%"
                x="-1000%"
                height="3000%"
                y="-1000%"
              >
                <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 3 0"></feColorMatrix>
              </filter>
            </svg>
            <span className="hero-actions__backdrop" aria-hidden="true"></span>
            <HeroAction href="#solutions" arrow="down-right">
              Explore solutions
            </HeroAction>
            <HeroAction href="#contact" arrow="up-right">
              Talk to our team
            </HeroAction>
          </div>
        </div>
        <div className="hero-bottom">
          <a className="scroll-link" href="#contents">
            Explore the profile
            <span className="arrow arrow--down" aria-hidden="true"></span>
          </a>
          <span className="eyebrow">Company profile · 2026</span>
        </div>
      </div>
    </section>
  );
}

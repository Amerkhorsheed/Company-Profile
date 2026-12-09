import s from "./emblem.module.css";

/** Damascus: the Umayyad Mosque's arcade, central dome and minarets, under a turning sun with birds passing. */
export default function DamascusEmblem() {
  const draw = (d) => ({ className: `${s.line} ${s.draw}`, pathLength: 1, style: { "--d": d } });
  return (
    <svg className={s.svg} viewBox="0 0 240 132" aria-hidden="true" focusable="false">
      {/* Sun */}
      <circle className={`${s.solid} ${s.anim} ${s.glow}`} cx="86" cy="30" r="16" opacity="0.35" />
      <g className={`${s.anim} ${s.spin}`}>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              {...draw(0)}
              className={`${s.line} ${s.draw} ${s.faint}`}
              x1={86 + Math.cos(a) * 15}
              y1={30 + Math.sin(a) * 15}
              x2={86 + Math.cos(a) * 20}
              y2={30 + Math.sin(a) * 20}
            />
          );
        })}
      </g>
      <circle {...draw(0)} cx="86" cy="30" r="9" />

      {/* Birds */}
      <g className={`${s.anim} ${s.fly}`}>
        <path {...draw(1)} className={`${s.line} ${s.draw} ${s.faint}`} d="M0 22q4-4 8 0q4-4 8 0M20 30q3-3 6 0q3-3 6 0" />
      </g>

      {/* Left minaret (square tower) */}
      <path className={s.tint} d="M40 120V48h14v72z" />
      <path {...draw(1)} d="M40 120V48h14v72M37 48h20M37 60h20M41 48l6-14 6 14M47 34v-5" />

      {/* Prayer hall with arcade */}
      <path className={s.tint} d="M58 120V86h124v34z" />
      <path {...draw(2)} d="M58 120V86h124v34" />
      <path
        {...draw(3)}
        d="M64 120v-16a7 7 0 0 1 14 0v16M84 120v-16a7 7 0 0 1 14 0v16M142 120v-16a7 7 0 0 1 14 0v16M162 120v-16a7 7 0 0 1 14 0v16"
      />

      {/* Central transept, drum and dome */}
      <path className={s.tint} d="M102 120V86l18-16 18 16v34zM108 58h24v12h-24zM107 58c0-14 7-22 13-27 6 5 13 13 13 27z" />
      <path {...draw(4)} d="M102 120V86l18-16 18 16v34M110 120v-18a10 10 0 0 1 20 0v18" />
      <path {...draw(5)} d="M108 70V58h24v12M107 58c0-14 7-22 13-27 6 5 13 13 13 27M120 31v-9" />
      <circle className={s.solid} cx="120" cy="20" r="2.2" />

      {/* Right minaret (tall, pointed) */}
      <path className={s.tint} d="M188 120V40h12v80z" />
      <path {...draw(6)} d="M188 120V40h12v80M185 40h18M185 54h18M185 70h18M189 40l5-24 5 24M194 16v-6" />

      {/* Ground */}
      <path {...draw(0)} d="M14 120h212" />
    </svg>
  );
}

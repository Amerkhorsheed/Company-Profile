import p from "./palette.module.css";
import s from "./PowerArt.module.css";

const rays = Array.from({ length: 12 }, (_, i) => i * 30);
const levels = [0, 1, 2, 3];

/** Energy: sun, a solar array, an inverter and a battery, with current flowing between them. */
export default function PowerArt() {
  return (
    <svg className={p.svg} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="power-panel">
          <path d="M70 176h196l38 112H108z" />
        </clipPath>
        <linearGradient id="power-sheen" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className={`${p.anim} ${s.rays}`}>
        {rays.map((angle) => (
          <rect key={angle} className={p.tone} x="394" y="18" width="6" height="16" rx="3" transform={`rotate(${angle} 397 82)`} />
        ))}
      </g>
      <circle className={p.tone} cx="397" cy="82" r="34" />

      <path className={`${p.anim} ${s.beam}`} d="M366 106 250 176" />

      <path className={p.ink} d="M70 176h196l38 112H108z" />
      <g className={s.grid}>
        <path d="M82 214h203M95 252h203" />
        <path d="M119 176l24 112M168 176l26 112M217 176l26 112" />
      </g>
      <g clipPath="url(#power-panel)">
        <rect className={`${p.anim} ${s.sheen}`} x="20" y="160" width="90" height="140" fill="url(#power-sheen)" />
      </g>
      <rect className={p.mist} x="176" y="288" width="12" height="40" rx="4" />
      <rect className={p.mist} x="138" y="322" width="88" height="10" rx="5" />

      <path className={p.line} d="M300 262h28v-14" />
      <path className={`${p.anim} ${s.flow}`} pathLength="100" d="M300 262h28v-14" />
      <rect className={p.paper} x="318" y="176" width="72" height="88" rx="18" />
      <rect className={p.mist} x="332" y="194" width="44" height="22" rx="6" />
      <path className={s.wave} d="M336 205c4-7 8-7 12 0s8 7 12 0 8-7 12 0" />
      <circle className={p.tone} cx="340" cy="240" r="5" />
      <circle className={p.mist} cx="356" cy="240" r="5" />

      <path className={p.line} d="M390 220h18" />
      <path className={`${p.anim} ${s.flow}`} pathLength="100" d="M390 220h18" />
      <rect className={p.ink} x="408" y="150" width="56" height="128" rx="16" />
      <rect className={p.mist} x="426" y="140" width="20" height="12" rx="4" />
      {levels.map((level) => (
        <rect
          key={level}
          className={`${p.anim} ${s.level}`}
          style={{ animationDelay: `${(3 - level) * 450}ms` }}
          x="418"
          y={166 + level * 27}
          width="36"
          height="19"
          rx="6"
        />
      ))}
    </svg>
  );
}

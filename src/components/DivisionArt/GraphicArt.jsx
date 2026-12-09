import p from "./palette.module.css";
import s from "./GraphicArt.module.css";

/** Brand design: an artboard with construction guides, a tile mark, swatches and a type specimen. */
export default function GraphicArt() {
  return (
    <svg className={p.svg} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      <rect className={p.paper} x="28" y="36" width="292" height="292" rx="22" />
      <path className={s.guide} d="M174 52v260M44 182h260M64 72l220 220M284 72 64 292" />
      <circle className={`${p.anim} ${s.orbit}`} cx="174" cy="182" r="92" />
      <circle className={s.guide} cx="174" cy="182" r="56" />

      <g className={`${p.anim} ${s.markA}`}>
        <rect className={p.tone} x="112" y="122" width="88" height="62" rx="14" />
      </g>
      <g className={`${p.anim} ${s.markB}`}>
        <rect className={p.blue} x="150" y="160" width="86" height="60" rx="14" />
      </g>
      <g className={`${p.anim} ${s.markC}`}>
        <rect className={p.ink} x="124" y="196" width="66" height="46" rx="12" />
      </g>

      {[
        ["tone", 36],
        ["blue", 100],
        ["ink", 164],
      ].map(([fill, y], i) => (
        <g key={fill} className={`${p.anim} ${s.swatch}`} style={{ animationDelay: `${i * 200}ms` }}>
          <rect className={p.paper} x="338" y={y} width="118" height="52" rx="14" />
          <rect className={p[fill]} x="348" y={y + 10} width="32" height="32" rx="9" />
          <rect className={p.mist} x="390" y={y + 16} width="52" height="7" rx="3.5" />
          <rect className={p.mist} x="390" y={y + 29} width="34" height="6" rx="3" />
        </g>
      ))}

      <rect className={p.ink} x="338" y="228" width="118" height="100" rx="18" />
      <text className={s.specimen} x="356" y="296">
        Aa
      </text>
      <rect className={s.specimenLine} x="420" y="262" width="22" height="5" rx="2.5" />
      <rect className={s.specimenLine} x="420" y="274" width="16" height="5" rx="2.5" />

      <g className={`${p.anim} ${s.cursor}`}>
        <path className={p.ink} d="M0 0l18 7-8 3-3 8z" />
      </g>
    </svg>
  );
}

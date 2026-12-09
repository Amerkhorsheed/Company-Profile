import p from "./palette.module.css";
import s from "./StratoArt.module.css";

const bars = [60, 92, 72, 112, 86, 124];
const rows = [0, 1, 2];

/** Software: a dashboard window, a phone app and a code editor tile. */
export default function StratoArt() {
  return (
    <svg className={p.svg} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      <rect className={p.paper} x="40" y="40" width="304" height="218" rx="20" />
      {[64, 80, 96].map((cx) => (
        <circle key={cx} className={p.mist} cx={cx} cy="64" r="5" />
      ))}
      <path className={p.line} d="M40 86h304" />
      {[110, 134, 158, 182].map((y, i) => (
        <rect key={y} className={i === 0 ? p.tone : p.mist} x="60" y={y} width="52" height="11" rx="5.5" />
      ))}
      <path className={p.line} d="M140 236h184" />
      {bars.map((h, i) => (
        <rect
          key={i}
          className={`${p.anim} ${s.bar} ${i === bars.length - 1 ? p.tone : p.toneSoft}`}
          style={{ animationDelay: `${i * 140}ms` }}
          x={150 + i * 29}
          y={236 - h}
          width="18"
          height={h}
          rx="5"
        />
      ))}

      <rect className={p.ink} x="22" y="226" width="176" height="104" rx="18" />
      <path className={p.lineTone} d="M44 254h36M88 254h54" />
      <path className={s.codeBlue} d="M58 276h62M128 276h28" />
      <path className={s.codeMuted} d="M58 298h44M110 298h52" />
      <rect className={`${p.anim} ${s.caret}`} x="168" y="290" width="3" height="16" rx="1.5" />

      <rect className={p.ink} x="320" y="112" width="116" height="210" rx="26" />
      <rect className={p.night} x="331" y="132" width="94" height="176" rx="14" />
      <rect className={`${p.anim} ${s.highlight}`} x="337" y="142" width="82" height="40" rx="10" />
      {rows.map((row) => (
        <g key={row} transform={`translate(0 ${row * 50})`}>
          <rect className={p.tone} x="345" y="152" width="20" height="20" rx="6" />
          <rect className={s.rowLine} x="372" y="154" width="38" height="6" rx="3" />
          <rect className={s.rowLineSoft} x="372" y="165" width="26" height="5" rx="2.5" />
        </g>
      ))}
      <rect className={s.rowLineSoft} x="360" y="292" width="36" height="5" rx="2.5" />
    </svg>
  );
}

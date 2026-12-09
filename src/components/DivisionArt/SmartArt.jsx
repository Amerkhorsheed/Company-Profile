import p from "./palette.module.css";
import s from "./SmartArt.module.css";

const windows = Array.from({ length: 12 }, (_, i) => ({ col: i % 3, row: Math.floor(i / 3) }));
const order = [4, 0, 8, 2, 10, 6, 1, 11, 5, 9, 3, 7];

/** Smart buildings: rooms lighting up in sequence, driven from one control panel. */
export default function SmartArt() {
  return (
    <svg className={p.svg} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      <rect className={p.paper} x="40" y="56" width="232" height="272" rx="22" />
      <rect className={p.mist} x="40" y="300" width="232" height="28" rx="0" />
      <rect className={p.paper} x="40" y="56" width="232" height="272" rx="22" fillOpacity="0" />
      {windows.map(({ col, row }, i) => {
        const x = 62 + col * 66;
        const y = 78 + row * 54;
        return (
          <g key={i}>
            <rect className={p.mist} x={x} y={y} width="56" height="42" rx="9" />
            <rect
              className={`${p.anim} ${s.light}`}
              style={{ animationDelay: `${order.indexOf(i) * 380}ms` }}
              x={x}
              y={y}
              width="56"
              height="42"
              rx="9"
            />
          </g>
        );
      })}
      <rect className={p.ink} x="138" y="294" width="36" height="34" rx="7" />

      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className={`${p.anim} ${s.signal}`}
          style={{ animationDelay: `${i * 300}ms` }}
          d={`M${300 - i * 10} ${150 - i * 14}a${30 + i * 14} ${30 + i * 14} 0 0 0 0 ${60 + i * 28}`}
        />
      ))}

      <rect className={p.ink} x="318" y="96" width="132" height="200" rx="26" />
      <circle className={s.track} cx="384" cy="170" r="40" />
      <circle className={`${p.anim} ${s.arc}`} cx="384" cy="170" r="40" pathLength="100" />
      <text className={s.temp} x="384" y="178" textAnchor="middle">
        21°
      </text>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(0 ${i * 30})`}>
          <rect className={s.rowLine} x="340" y="236" width="44" height="7" rx="3.5" />
          <rect className={s.switch} x="398" y="230" width="34" height="18" rx="9" />
          <circle className={`${p.anim} ${s.knob}`} style={{ animationDelay: `${i * 900}ms` }} cx="407" cy="239" r="6" />
        </g>
      ))}
    </svg>
  );
}

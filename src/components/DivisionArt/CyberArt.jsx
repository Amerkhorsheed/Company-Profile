import p from "./palette.module.css";
import s from "./CyberArt.module.css";

const HUB = { x: 240, y: 180 };
const nodes = [
  { x: 74, y: 70 },
  { x: 406, y: 70 },
  { x: 48, y: 214 },
  { x: 432, y: 214 },
  { x: 132, y: 314 },
  { x: 348, y: 314 },
];

/** Infrastructure & security: devices linked to a protected core, with data pulses on every link. */
export default function CyberArt() {
  return (
    <svg className={p.svg} viewBox="0 0 480 360" aria-hidden="true" focusable="false">
      {nodes.map((node, i) => (
        <g key={i}>
          <path className={p.line} d={`M${node.x} ${node.y}L${HUB.x} ${HUB.y}`} />
          <path
            className={`${p.anim} ${s.pulse}`}
            style={{ animationDelay: `${i * 420}ms` }}
            pathLength="100"
            d={`M${node.x} ${node.y}L${HUB.x} ${HUB.y}`}
          />
        </g>
      ))}

      <circle className={`${p.anim} ${s.ring}`} cx={HUB.x} cy={HUB.y} r="88" />
      <circle className={`${p.anim} ${s.ringOuter}`} cx={HUB.x} cy={HUB.y} r="112" />

      {nodes.map((node, i) => (
        <g key={`n${i}`}>
          <rect className={p.paper} x={node.x - 28} y={node.y - 28} width="56" height="56" rx="16" />
          {i % 2 === 0 ? (
            <rect className={p.mist} x={node.x - 13} y={node.y - 9} width="26" height="18" rx="4" />
          ) : (
            <circle className={p.mist} cx={node.x} cy={node.y} r="11" />
          )}
          <circle className={`${p.anim} ${s.led}`} style={{ animationDelay: `${i * 300}ms` }} cx={node.x + 17} cy={node.y - 17} r="4" />
        </g>
      ))}

      <rect className={p.tone} x={HUB.x - 54} y={HUB.y - 54} width="108" height="108" rx="28" />
      <path
        className={s.shield}
        d={`M${HUB.x} ${HUB.y - 30}l24 10v17c0 15-10 27-24 33-14-6-24-18-24-33v-17z`}
      />
      <path className={s.check} d={`M${HUB.x - 10} ${HUB.y}l7 7 14-14`} />
    </svg>
  );
}

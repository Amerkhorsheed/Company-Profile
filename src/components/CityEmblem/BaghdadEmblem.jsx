import s from "./emblem.module.css";

const RIVER = "q10 -4 20 0t20 0".repeat(8);
const FRONDS = "M0 0c-8-4-14-2-18 4M0 0c-6-10-12-12-18-10M0 0c4-10 10-12 16-10M0 0c8-4 14-2 18 4M0 0c0-8-2-14-6-18";

/** A palm tree whose crown sways about the base of its trunk. */
function Palm({ x, late = false }) {
  const draw = (d) => ({ className: `${s.line} ${s.draw}`, pathLength: 1, style: { "--d": d } });
  return (
    <g className={`${s.anim} ${late ? s.swayLate : s.sway}`}>
      <path {...draw(1)} d={`M${x} 104c2-16 1-30-2-42`} />
      <path {...draw(2)} transform={`translate(${x - 2} 62)`} d={FRONDS} />
    </g>
  );
}

/** Baghdad: the split domes of the Al-Shaheed Monument with its flame, palms either side, and the Tigris. */
export default function BaghdadEmblem() {
  const draw = (d) => ({ className: `${s.line} ${s.draw}`, pathLength: 1, style: { "--d": d } });
  return (
    <svg className={s.svg} viewBox="0 0 240 132" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="baghdad-river">
          <rect x="8" y="106" width="224" height="26" />
        </clipPath>
      </defs>

      {/* Moon */}
      <circle className={`${s.solid} ${s.anim} ${s.glow}`} cx="180" cy="26" r="15" opacity="0.35" />
      <circle {...draw(0)} cx="180" cy="26" r="9" />

      <Palm x={44} />
      <Palm x={198} late />

      {/* Al-Shaheed Monument: two half domes split around a flame */}
      <path className={s.tint} d="M114 98V30c-12 10-30 26-30 46 0 12 6 19 14 22zM126 98V22c14 12 32 30 32 52 0 13-7 21-16 24z" />
      <path {...draw(3)} d="M114 98V30c-12 10-30 26-30 46 0 12 6 19 14 22z" />
      <path {...draw(4)} d="M126 98V22c14 12 32 30 32 52 0 13-7 21-16 24z" />
      <path {...draw(5)} className={`${s.line} ${s.draw} ${s.faint}`} d="M114 46c-9 8-18 18-20 30M126 40c10 9 20 20 22 34" />
      <path
        className={`${s.solid} ${s.anim} ${s.flicker}`}
        d="M120 94c-4-5-4-10 0-16 4 6 4 11 0 16z"
      />

      {/* Platform */}
      <path {...draw(2)} d="M76 104V98h88v6M66 104h108" />

      {/* Riverbank and the Tigris */}
      <path {...draw(0)} d="M12 104h216" />
      <g clipPath="url(#baghdad-river)">
        <path className={`${s.line} ${s.faint} ${s.anim} ${s.flow}`} d={`M8 114${RIVER}`} />
        <path className={`${s.line} ${s.faint} ${s.anim} ${s.flowSlow}`} d={`M-12 124${RIVER}`} />
      </g>
    </svg>
  );
}

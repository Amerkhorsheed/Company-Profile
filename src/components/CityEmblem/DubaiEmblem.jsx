import s from "./emblem.module.css";

// One period of the sea's wave pattern is 40 units; the path runs a period past the edge so it can loop.
const WAVE = "q10 -5 20 0t20 0".repeat(8);

/** Dubai: the skyline led by the Burj Khalifa, the Burj Al Arab sail, and the sea rolling beneath. */
export default function DubaiEmblem() {
  const draw = (d) => ({ className: `${s.line} ${s.draw}`, pathLength: 1, style: { "--d": d } });
  return (
    <svg className={s.svg} viewBox="0 0 240 132" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="dubai-sea">
          <rect x="8" y="104" width="224" height="28" />
        </clipPath>
      </defs>

      {/* Low sun */}
      <circle className={`${s.solid} ${s.anim} ${s.glow}`} cx="48" cy="44" r="18" opacity="0.35" />
      <circle {...draw(0)} cx="48" cy="44" r="11" />

      {/* Towers to the left */}
      <path className={s.tint} d="M66 108V60h16v48zM86 108V72l8-8 8 8v36z" />
      <path {...draw(1)} d="M66 108V60h16v48M70 68h8M70 76h8M70 84h8M70 92h8M86 108V72l8-8 8 8v36M94 64v-6" />

      {/* Burj Khalifa */}
      <path
        className={s.tint}
        d="M106 108V84h3V64h3V46h3V30h3V12l2-8 2 8v18h3v16h3v18h3v20h3v24z"
      />
      <path
        {...draw(2)}
        d="M106 108V84h3V64h3V46h3V30h3V12l2-8 2 8v18h3v16h3v18h3v20h3v24M120 108V40"
      />
      <circle className={`${s.solid} ${s.anim} ${s.blink}`} cx="120" cy="3" r="2.4" />

      {/* Towers to the right */}
      <path className={s.tint} d="M140 108V70c0-8 16-8 16 0v38zM160 108V84h12v24z" />
      <path {...draw(3)} d="M140 108V70c0-8 16-8 16 0v38M148 62v-6M160 108V84h12v24" />

      {/* Burj Al Arab sail */}
      <path className={s.tint} d="M186 108V40c18 14 28 38 26 68z" />
      <path {...draw(4)} d="M186 108V30M186 40c18 14 28 38 26 68M186 62c8 1 14 5 19 12M186 84c9 0 16 3 22 8" />

      {/* Shore and sea */}
      <path {...draw(0)} d="M12 108h216" />
      <g clipPath="url(#dubai-sea)">
        <path className={`${s.line} ${s.faint} ${s.anim} ${s.flow}`} d={`M8 116${WAVE}`} />
        <path className={`${s.line} ${s.faint} ${s.anim} ${s.flowSlow}`} d={`M-12 126${WAVE}`} />
      </g>
    </svg>
  );
}

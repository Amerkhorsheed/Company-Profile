import { MARK_TILES, MARK_VIEWBOX } from "./logoGeometry.js";

/** The three-tile brand mark on its own, decorative. */
export default function LogoMark({ className }) {
  return (
    <svg
      className={className}
      viewBox={MARK_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      {MARK_TILES.map(([fill, d], index) => (
        <path key={d} data-tile={index + 1} d={d} fill={fill} />
      ))}
    </svg>
  );
}

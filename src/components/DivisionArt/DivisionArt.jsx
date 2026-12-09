import PlayWhenVisible from "../PlayWhenVisible/PlayWhenVisible.jsx";
import CyberArt from "./CyberArt.jsx";
import GraphicArt from "./GraphicArt.jsx";
import PowerArt from "./PowerArt.jsx";
import SmartArt from "./SmartArt.jsx";
import StratoArt from "./StratoArt.jsx";

const artBySlug = {
  strato: StratoArt,
  cyber: CyberArt,
  power: PowerArt,
  smart: SmartArt,
  graphic: GraphicArt,
};

/** Picks the illustration for a division and animates it only while it is visible. */
export default function DivisionArt({ slug, className }) {
  const Art = artBySlug[slug];
  if (!Art) return null;
  return (
    <PlayWhenVisible className={className}>
      <Art />
    </PlayWhenVisible>
  );
}

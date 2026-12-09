import BaghdadEmblem from "./BaghdadEmblem.jsx";
import DamascusEmblem from "./DamascusEmblem.jsx";
import DubaiEmblem from "./DubaiEmblem.jsx";

const emblems = {
  Damascus: DamascusEmblem,
  Dubai: DubaiEmblem,
  Baghdad: BaghdadEmblem,
};

/** The landmark line drawing for one of the company's cities. */
export default function CityEmblem({ city }) {
  const Emblem = emblems[city];
  return Emblem ? <Emblem /> : null;
}

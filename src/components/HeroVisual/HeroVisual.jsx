import WaveCanvas from "../WaveCanvas/WaveCanvas.jsx";
import WaveImage from "../WaveImage/WaveImage.jsx";
import styles from "./HeroVisual.module.css";

/** The home hero picture: the static wave paints first, then the live ribbon fades in over it. */
export default function HeroVisual() {
  return (
    <div className={styles.visual} aria-hidden="true">
      <WaveImage className={styles.image} sizes="(max-width: 860px) 180vw, 100vw" priority />
      <WaveCanvas className={styles.canvas} />
    </div>
  );
}

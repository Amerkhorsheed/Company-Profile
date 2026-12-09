import Image from "next/image";
import wave from "../../../public/brand/wave.webp";

/** The brand particle wave, served responsively. Decorative. */
export default function WaveImage({ className, sizes = "100vw", priority = false }) {
  return (
    <Image
      src={wave}
      alt=""
      aria-hidden="true"
      className={className}
      sizes={sizes}
      quality={80}
      placeholder="empty"
      {...(priority ? { preload: true, loading: "eager", fetchPriority: "high" } : {})}
    />
  );
}

import { useEffect, useRef } from "react";

function createHeroDisplacementMap() {
  const canvas = document.createElement("canvas");
  const size = 128;
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const map = context.createImageData(size, size);
  const center = (size - 1) / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - center) / center;
      const dy = (y - center) / center;
      const distance = Math.hypot(dx, dy);
      if (distance >= 1) continue;

      // Sample inward near the cursor so the visible particles separate outward.
      const falloff = (1 - distance) ** 2 * Math.min(distance / 0.36, 1);
      const offset = (y * size + x) * 4;
      map.data[offset] = 128 - (dx / distance) * falloff * 200;
      map.data[offset + 1] = 128 - (dy / distance) * falloff * 200;
      map.data[offset + 2] = 128;
      map.data[offset + 3] = Math.min((1 - distance) * 8, 1) * 255;
    }
  }
  context.putImageData(map, 0, 0);
  return canvas.toDataURL();
}

function connectWave(wave, field, displacement) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pointer = null;
  let frame = 0;
  let strength = 0;
  let velocity = 0;
  let fieldImage;
  let fieldBounds = "";

  function requestFrame() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function render() {
    frame = 0;
    const bounds = wave.getBoundingClientRect();
    const x = pointer && pointer.x - bounds.left;
    const y = pointer && pointer.y - bounds.top;
    const overWave =
      pointer && x >= 0 && x < bounds.width && y >= 0 && y < bounds.height;

    if (overWave) {
      const radius = Math.max(90, Math.min(132, bounds.width * 0.095));
      const nextBounds = [x - radius, y - radius, radius * 2, radius * 2];
      const boundsKey = nextBounds.join();
      if (fieldBounds !== boundsKey) {
        fieldBounds = boundsKey;
        ["x", "y", "width", "height"].forEach((attribute, index) => {
          field.setAttribute(attribute, nextBounds[index]);
          displacement.setAttribute(attribute, nextBounds[index]);
        });
      }
    }

    const target = overWave ? 46 : 0;
    velocity = (velocity + (target - strength) * 0.085) * 0.73;
    strength += velocity;
    const settled =
      Math.abs(strength - target) < 0.12 && Math.abs(velocity) < 0.12;
    if (settled) {
      strength = target;
      velocity = 0;
    }

    displacement.setAttribute("scale", Math.max(0, strength));
    wave.classList.toggle("is-displaced", !settled || target > 0);
    if (!settled) requestFrame();
  }

  function release() {
    pointer = null;
    if (frame || strength) requestFrame();
  }

  function move(event) {
    if (event.pointerType !== "mouse" || reducedMotion.matches) return;
    if (event.target.closest("a, button")) {
      release();
      return;
    }

    if (fieldImage === undefined) {
      fieldImage = createHeroDisplacementMap();
      if (fieldImage) field.setAttribute("href", fieldImage);
    }
    if (!fieldImage) return;

    pointer = { x: event.clientX, y: event.clientY };
    requestFrame();
  }

  function reset() {
    pointer = null;
    cancelAnimationFrame(frame);
    frame = strength = velocity = 0;
    displacement.setAttribute("scale", 0);
    wave.classList.remove("is-displaced");
  }

  window.addEventListener("blur", release);
  reducedMotion.addEventListener("change", reset);
  return {
    move,
    release,
    disconnect() {
      window.removeEventListener("blur", release);
      reducedMotion.removeEventListener("change", reset);
      reset();
    },
  };
}

export function useHeroWave() {
  const wave = useRef(null);
  const field = useRef(null);
  const displacement = useRef(null);
  const motion = useRef(null);

  useEffect(() => {
    const controller = connectWave(
      wave.current,
      field.current,
      displacement.current,
    );
    motion.current = controller;
    return () => {
      controller.disconnect();
      motion.current = null;
    };
  }, []);

  return {
    wave,
    field,
    displacement,
    move: (event) => motion.current?.move(event),
    release: () => motion.current?.release(),
  };
}

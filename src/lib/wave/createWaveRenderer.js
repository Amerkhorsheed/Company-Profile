import buildField from "./geometry/field.js";
import buildHaze from "./geometry/haze.js";
import buildOrbits from "./geometry/orbits.js";
import buildRibbon from "./geometry/ribbon.js";
import { createLayer } from "./gl.js";
import { fieldVertex } from "./glsl/field.js";
import { hazeFragment, hazeVertex } from "./glsl/haze.js";
import { orbitsVertex } from "./glsl/orbits.js";
import { ribbonVertex } from "./glsl/ribbon.js";
import { spriteFragment } from "./glsl/sprite.js";
import createMotion from "./motion.js";

const ART_HEIGHT = 534; // the scene is designed on a 1600 x 534 artboard
const MAX_DPR = 1.75;
const MIN_DPR = 1;
const SLOW_FRAME_MS = 24;

/**
 * Draws the live hero scene into `canvas`: haze, data field, ribbon, then orbits, back to front.
 * Framework-free: the caller owns the lifecycle. Returns null when WebGL is unavailable.
 */
export default function createWaveRenderer(canvas) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const layers = [
    createLayer(gl, { vertex: hazeVertex, fragment: hazeFragment, geometry: buildHaze(), mode: gl.TRIANGLES }),
    createLayer(gl, { vertex: fieldVertex, fragment: spriteFragment, geometry: buildField(), mode: gl.POINTS }),
    createLayer(gl, { vertex: ribbonVertex, fragment: spriteFragment, geometry: buildRibbon(), mode: gl.POINTS }),
    createLayer(gl, { vertex: orbitsVertex, fragment: spriteFragment, geometry: buildOrbits(), mode: gl.POINTS }),
  ];

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const motion = createMotion();
  let dprLimit = MAX_DPR;
  let size = { resolution: [1, 1], scale: 1 };
  let frame = 0;
  let last = 0;
  let slowFrames = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, dprLimit);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    size = { resolution: [width, height], scale: Math.max(height / ART_HEIGHT, dpr * 0.8) };
  }

  // If frames stay slow, render at a lower pixel density rather than drop frames.
  function adapt(frameMs) {
    slowFrames = frameMs > SLOW_FRAME_MS ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 45 && dprLimit > MIN_DPR) {
      dprLimit = Math.max(MIN_DPR, dprLimit - 0.25);
      slowFrames = 0;
      resize();
    }
  }

  function draw(now) {
    const frameMs = last ? now - last : 16;
    last = now;
    adapt(frameMs);
    const values = {
      ...motion.step(Math.min(frameMs, 50) / 1000),
      u_resolution: size.resolution,
      u_scale: size.scale,
    };
    gl.clear(gl.COLOR_BUFFER_BIT);
    for (const layer of layers) layer.draw(values);
    frame = requestAnimationFrame(draw);
  }

  return {
    resize,
    start() {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    setPointer: motion.setPointer,
    setScroll: motion.setScroll,
    destroy() {
      cancelAnimationFrame(frame);
      frame = 0;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

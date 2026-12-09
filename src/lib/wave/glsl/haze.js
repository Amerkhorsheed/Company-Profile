import { noise, scene } from "./common.js";

// The soft, smoky volume behind the ribbon, drawn as one full-canvas pass.

export const hazeVertex = /* glsl */ `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const hazeFragment = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_intro;
uniform float u_scroll;
uniform float u_hover;
uniform vec2 u_pointer;

${noise}
${scene}

const float DEPTH = 0.4;

void main() {
  vec2 p = vec2(gl_FragCoord.x / u_resolution.x, 1.0 - gl_FragCoord.y / u_resolution.y);
  // Sample where the parallax moved the scene, so the haze travels with the ribbon.
  p -= parallax(vec2(0.0), DEPTH, u_pointer, u_hover, u_scroll);
  float t = u_time;

  float centre = spineY(p.x, t);
  float width = 0.1 + 0.09 * smoothstep(0.05, 0.9, p.x);
  float d = (p.y - centre) / width;
  vec2 q = p * vec2(ASPECT, 1.0);
  float n = valueNoise(q * 2.4 + vec2(-t * 0.08, t * 0.03)) * 0.6
          + valueNoise(q * 6.0 + vec2(t * 0.05, -t * 0.04)) * 0.4;
  float band = exp(-d * d * 1.25) * (0.4 + 0.95 * n);

  // A looser plume drifts below the ribbon on the left.
  float dp = (p.y - centre - 0.12) / 0.15;
  float plume = exp(-dp * dp) * smoothstep(0.0, 0.3, p.x) * (1.0 - smoothstep(0.3, 0.6, p.x)) * n * 0.55;

  float ends = smoothstep(0.02, 0.36, p.x) * (1.0 - smoothstep(0.86, 1.0, p.x));
  float smoke = clamp((band * ends + plume) * 0.3, 0.0, 0.4);

  // A tinted glow lives in the ribbon's core: blue where it starts, teal where it rises.
  float coreD = (p.y - centre) / (width * 0.75);
  float core = exp(-coreD * coreD * 1.6) * smoothstep(0.08, 0.4, p.x) * (1.0 - smoothstep(0.88, 1.0, p.x))
    * (0.55 + 0.45 * n) * 0.28;
  vec3 tint = mix(vec3(0.33, 0.48, 0.9), vec3(0.16, 0.74, 0.7), smoothstep(0.4, 0.85, p.x));
  vec3 grey = mix(vec3(0.5, 0.57, 0.68), vec3(0.45, 0.62, 0.68), smoothstep(0.45, 0.95, p.x));

  float intro = stage(u_intro, 0.0, 0.7);
  float a = clamp(smoke + core, 0.0, 0.55) * intro;
  vec3 color = (grey * smoke + tint * core) / max(smoke + core, 0.0001);
  gl_FragColor = vec4(color * a, a);
}
`;

// GLSL for the hero particle ribbon. Every point is placed on the GPU from its grid coordinate and time.

export const vertexShader = /* glsl */ `
attribute vec2 a_grid;      // x: position along the ribbon (0..1), y: position across it (-1..1)
attribute float a_ribbon;   // which ribbon this point belongs to
attribute float a_seed;     // per-point random, for shimmer

uniform float u_time;
uniform float u_aspect;
uniform float u_dpr;
uniform vec2 u_pointer;     // clip-space pointer, eased on the CPU

varying float v_alpha;
varying float v_mix;

void main() {
  float u = a_grid.x;
  float v = a_grid.y;
  float r = a_ribbon;
  float t = u_time;

  // The ribbon rises gently to the right and sways over time.
  float center = 0.11 * sin(u * 3.1 + t * 0.35 + r * 1.9) + (u - 0.45) * 0.42 - 0.04 + r * 0.05;
  float twist = u * (4.2 + r * 1.3) + t * (0.55 + r * 0.15) + r * 2.1;
  float width = (0.13 + 0.07 * sin(u * 2.4 + t * 0.27 + r)) * (0.35 + u * 0.9);
  float depth = sin(twist) * v;

  float x = mix(-0.25, 1.08, u) * 2.0 - 1.0;
  float y = center + v * width * cos(twist);

  // A soft swell follows the pointer.
  vec2 d = vec2((x - u_pointer.x) * u_aspect, y - u_pointer.y);
  y += 0.045 * exp(-dot(d, d) * 6.0) * sign(v + 0.001);

  gl_Position = vec4(x, y * 1.6, 0.0, 1.0);

  float shimmer = 0.75 + 0.25 * sin(t * 1.7 + a_seed * 40.0);
  float fadeIn = smoothstep(0.02, 0.42, u);
  float fadeOut = 1.0 - smoothstep(0.9, 1.0, u);
  float edge = 1.0 - smoothstep(0.75, 1.0, abs(v));
  v_alpha = fadeIn * fadeOut * (0.35 + 0.65 * edge) * shimmer * (0.55 + 0.45 * (depth * 0.5 + 0.5));
  v_mix = clamp(u * 0.9 + depth * 0.25 + r * 0.15, 0.0, 1.0);

  gl_PointSize = (1.1 + 1.6 * (depth * 0.5 + 0.5)) * u_dpr;
}
`;

export const fragmentShader = /* glsl */ `
precision mediump float;

uniform vec3 u_colorA;
uniform vec3 u_colorB;

varying float v_alpha;
varying float v_mix;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = v_alpha * smoothstep(0.5, 0.15, d);
  if (a < 0.01) discard;
  vec3 color = mix(u_colorA, u_colorB, v_mix);
  gl_FragColor = vec4(color * a, a);
}
`;

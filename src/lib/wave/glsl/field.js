import { noise, scene } from "./common.js";
import { frameUniforms } from "./uniforms.js";

// The dotted data field behind the ribbon, and the equalizer streaks to the right of the crossing.

export const fieldVertex = /* glsl */ `
attribute vec2 a_cell; // column and row, each 0..1
attribute vec2 a_meta; // kind (0 grid, 1 streak), random seed

${frameUniforms}
${noise}
${scene}

const vec3 FIELD_BLUE = vec3(0.36, 0.56, 0.86);
const vec3 FIELD_TEAL = vec3(0.24, 0.73, 0.72);

void main() {
  float kind = a_meta.x;
  float seed = a_meta.y;
  float t = u_time;
  vec2 p;
  float alpha;
  float appear;
  float halo;
  vec3 color;

  if (kind < 0.5) {
    p = vec2(mix(0.0, 0.74, a_cell.x), mix(0.15, 0.63, a_cell.y));
    p.y += 0.005 * sin(p.x * 16.0 - t * 1.2 + a_cell.y * 3.0);
    float box = smoothstep(0.0, 0.3, p.x) * (1.0 - smoothstep(0.56, 0.74, p.x))
      * smoothstep(0.15, 0.27, p.y) * (1.0 - smoothstep(0.5, 0.63, p.y));
    float organic = smoothstep(0.22, 0.78, valueNoise(p * vec2(8.0, 6.0) + vec2(t * 0.05, 0.0)));
    float wave = 0.5 + 0.5 * sin(p.x * 11.0 - p.y * 6.0 - t * 0.85);
    alpha = box * (0.35 + 0.65 * organic) * (0.45 + 0.55 * wave);
    halo = smoothstep(0.0, 0.12, p.x) * (1.0 - smoothstep(0.66, 0.76, p.x));
    color = mix(FIELD_BLUE, FIELD_TEAL, valueNoise(p * 5.0 + 3.0));
    appear = stage(u_intro, 0.12 + (0.74 - p.x) * 0.6 + seed * 0.08, 0.3);
  } else {
    // Each column rises and falls like a level meter.
    p = vec2(mix(0.8, 1.0, a_cell.x), mix(0.25, 0.4, a_cell.y));
    float level = 0.2 + 0.8 * valueNoise(vec2(a_cell.x * 16.0, t * 0.7));
    float inBar = 1.0 - smoothstep(level - 0.12, level, abs(a_cell.y - 0.5) * 2.0);
    alpha = inBar * smoothstep(0.0, 0.25, a_cell.x) * (1.0 - smoothstep(0.75, 1.0, a_cell.x)) * 0.7;
    halo = 0.0;
    color = FIELD_TEAL;
    appear = stage(u_intro, 0.55 + a_cell.x * 0.25, 0.3);
  }

  // A lens follows the pointer: dots nearby swell, brighten and lean away.
  vec2 d = (p - u_pointer) * vec2(ASPECT, 1.0);
  float near = exp(-dot(d, d) * 50.0) * u_hover;
  p += normalize(d + 0.0001) * near * vec2(0.004, 0.012);
  p = parallax(p, 0.3, u_pointer, u_hover, u_scroll);
  gl_Position = toClip(p);

  v_color = mix(color, FIELD_TEAL, near);
  v_alpha = clamp((alpha + near * 0.65 * halo) * appear, 0.0, 1.0);
  v_soft = 0.0;
  gl_PointSize = max(1.0, 1.9 * u_scale * mix(0.2, 1.0, appear) * (1.0 + near * 1.3));
}
`;

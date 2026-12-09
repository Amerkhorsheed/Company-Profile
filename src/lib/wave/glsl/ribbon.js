import { noise, scene } from "./common.js";
import { frameUniforms } from "./uniforms.js";

// The twisting particle sheets, their bright edge filaments and the sparkles that ride on them.

export const ribbonVertex = /* glsl */ `
attribute vec2 a_uv;   // x along the ribbon (0..1), v across it (-1..1)
attribute vec3 a_meta; // sheet index, kind (0 dust, 1 filament, 2 sparkle), random seed

${frameUniforms}
${noise}
${scene}

const vec3 BLUE_SOFT = vec3(0.55, 0.66, 0.93);
const vec3 BLUE = vec3(0.36, 0.53, 0.92);
const vec3 TEAL = vec3(0.25, 0.77, 0.72);
const vec3 CYAN = vec3(0.10, 0.82, 0.78);
const vec3 MIST = vec3(0.64, 0.70, 0.78);

void main() {
  float sheet = a_meta.x;
  float kind = a_meta.y;
  float seed = a_meta.z;
  float t = u_time;
  float x = a_uv.x;
  float v = a_uv.y;

  vec3 point = ribbonPoint(x, v, t, sheet);
  float facing = point.z * 0.5 + 0.5;

  // Intro: a front sweeps left to right and particles condense out of a loose scatter.
  float front = u_intro * 1.75 - 0.32;
  float reveal = clamp((front - x) / 0.32, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);
  float loose = (1.0 - reveal) * (1.0 - reveal);
  vec2 scatter = vec2(hash12(vec2(seed, 1.7)) - 0.5, hash12(vec2(seed, 9.1)) - 0.5) * vec2(0.08, 0.6);
  vec2 pos = point.xy + scatter * loose;

  // The ribbon parts softly around the pointer.
  vec2 d = (pos - u_pointer) * vec2(ASPECT, 1.0);
  float near = exp(-dot(d, d) * 16.0) * u_hover;
  pos += normalize(d + 0.0001) * near * vec2(0.012, 0.04);

  pos = parallax(pos, 0.55 + 0.6 * facing, u_pointer, u_hover, u_scroll);
  gl_Position = toClip(pos);

  // Colour drifts from soft blue on the left to teal on the right; the sheet's back face mists over.
  vec3 base = mix(BLUE_SOFT, BLUE, smoothstep(0.08, 0.42, x));
  base = mix(base, TEAL, smoothstep(0.42, 0.82, x + point.z * 0.06));
  base = mix(base, MIST, (1.0 - facing) * 0.5);

  float edge = smoothstep(0.8, 1.0, abs(v));
  float ends = smoothstep(0.0, 0.2, x) * (1.0 - smoothstep(0.9, 1.0, x));
  float pulseX = fract(t * 0.05 + sheet * 0.37) * 1.6 - 0.3;
  float pulse = exp(-(x - pulseX) * (x - pulseX) * 90.0);

  float alpha;
  float size;
  float soft;
  vec3 color;
  if (kind < 0.5) {
    // Dust: the dotted fabric of the sheet, denser and stronger towards the right.
    alpha = (0.26 + 0.5 * smoothstep(0.1, 0.75, x)) * (0.35 + 0.65 * facing) + edge * 0.3;
    alpha *= 0.78 + 0.22 * sin(t * 1.6 + seed * 50.0);
    alpha += pulse * 0.3;
    size = 1.5 + 1.3 * facing;
    soft = 0.0;
    color = mix(base, CYAN, edge * 0.55 + pulse * 0.5);
  } else if (kind < 1.5) {
    // Filament: a luminous thread along each sheet edge, carrying the travelling pulse.
    alpha = (0.5 + 0.4 * facing) * mix(0.55, 1.0, smoothstep(0.12, 0.5, x)) + pulse * 0.5;
    size = 3.0 + 1.6 * facing + pulse * 3.5;
    soft = 1.0;
    color = mix(mix(BLUE, CYAN, smoothstep(0.25, 0.62, x)), CYAN, pulse);
  } else {
    // Sparkle: a white-hot point that blooms and fades.
    float twinkle = pow(0.5 + 0.5 * sin(t * (0.7 + seed) + seed * 40.0), 6.0);
    alpha = twinkle;
    size = 8.0 + 8.0 * twinkle;
    soft = 2.0;
    color = CYAN;
  }

  alpha *= 1.0 - sheet * 0.22;
  alpha += near * 0.22 * step(kind, 1.5);
  v_alpha = clamp(alpha * ends * reveal, 0.0, 1.0);
  v_color = color;
  v_soft = soft;
  gl_PointSize = max(1.0, size * u_scale * (1.0 + near * 0.7));
}
`;

// GLSL shared by every layer of the hero scene. No uniforms live here, so any shader stage can include it.
//
// Scene space ("artwork space"): x runs 0..1 left to right, y runs 0..1 top to bottom,
// and the canvas is ASPECT times wider than it is tall (the hero art box is 1600 x 534).

export const noise = /* glsl */ `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
`;

export const scene = /* glsl */ `
const float ASPECT = 2.996;
const float TAU = 6.28318;

// Eased 0..1 progress of an intro beat that starts at \`start\` and lasts \`span\` (both in intro units).
float stage(float intro, float start, float span) {
  float k = clamp((intro - start) / span, 0.0, 1.0);
  return k * k * (3.0 - 2.0 * k);
}

// Height of the ribbon's spine: low on the left, a flat run through the middle, rising to the top right.
float spineY(float x, float t) {
  float base = 0.79 - 0.5 * x + 0.55 * x * x - 0.68 * x * x * x;
  return base + 0.022 * sin(x * 4.3 + t * 0.31) + 0.01 * sin(x * 9.0 - t * 0.23);
}

// Twist of a sheet along its length: slow on the left, one crossing near x = 0.58, tighter to the right.
float twistAngle(float x, float t, float sheet) {
  float rate = mix(3.0, 6.0, smoothstep(0.2, 0.8, x));
  return (x - 0.58) * rate + 1.5708 + 0.32 * sin(t * 0.19 + x * 1.6 + sheet) + sheet * 0.7;
}

float halfWidth(float x, float t, float sheet) {
  float w = 0.15 + 0.08 * smoothstep(0.55, 1.0, x) + 0.02 * sin(x * 3.1 - t * 0.17);
  return w * (1.0 + sheet * 0.14);
}

// A point on ribbon sheet \`sheet\` at (x along, v across -1..1). Returns (x, y, facing -1..1).
vec3 ribbonPoint(float x, float v, float t, float sheet) {
  float angle = twistAngle(x, t, sheet);
  float y = spineY(x, t) + (sheet - 1.0) * 0.022
    + v * halfWidth(x, t, sheet) * cos(angle)
    + 0.009 * sin(v * 4.0 + x * 22.0 - t * 1.05);
  return vec3(x, y, v * sin(angle));
}

// Layers shift by depth with the pointer and drift upwards at different rates as the hero scrolls away.
vec2 parallax(vec2 p, float depth, vec2 pointer, float hover, float scroll) {
  return p + (pointer - 0.5) * hover * depth * vec2(-0.01, -0.028) - vec2(0.0, scroll * depth * 0.14);
}

vec4 toClip(vec2 p) {
  return vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}
`;

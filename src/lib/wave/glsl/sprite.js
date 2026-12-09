// Fragment shader shared by every point layer: crisp dots, soft glows, and glows with a white-hot core.

export const spriteFragment = /* glsl */ `
precision mediump float;

varying vec3 v_color;
varying float v_alpha;
varying float v_soft; // 0 crisp dot, 1 soft glow, 2 glow with a bright core

void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(c, c);
  if (d2 > 1.0) discard;
  float crisp = 1.0 - smoothstep(0.35, 1.0, d2);
  float glow = exp(-d2 * 3.2) * (1.0 - d2);
  float shape = v_soft < 0.5 ? crisp : glow;
  vec3 color = v_soft > 1.5 ? mix(v_color, vec3(1.0), exp(-d2 * 16.0)) : v_color;
  float a = v_alpha * shape;
  if (a < 0.004) discard;
  gl_FragColor = vec4(color * a, a);
}
`;

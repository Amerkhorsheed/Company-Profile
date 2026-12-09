import { noise, scene } from "./common.js";
import { frameUniforms } from "./uniforms.js";

// Thin orbit rings around the ribbon, with glowing nodes that travel along them trailing comet tails.

export const orbitsVertex = /* glsl */ `
attribute vec4 a_ellipse; // centre x, centre y (artwork space), radius x, radius y (in canvas heights)
attribute vec4 a_orbit;   // rotation, start angle, angular speed, parallax depth
attribute vec3 a_nodes;   // angle offsets of up to three nodes on this ring (99 = none)
attribute vec3 a_point;   // line: (position 0..1, 0, seed) / node: (angle offset, 1, seed)
attribute vec3 a_color;   // node colour

${frameUniforms}
${noise}
${scene}

const vec3 LINE = vec3(0.6, 0.65, 0.72);
const vec3 TRAIL = vec3(0.3, 0.7, 0.78);

vec2 onRing(float angle, float rotation) {
  vec2 q = vec2(a_ellipse.z * cos(angle), a_ellipse.w * sin(angle));
  float c = cos(rotation);
  float s = sin(rotation);
  q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  return vec2(a_ellipse.x + q.x / ASPECT, a_ellipse.y + q.y);
}

void main() {
  float t = u_time;
  float kind = a_point.y;
  float rotation = a_orbit.x + 0.05 * sin(t * 0.09 + a_orbit.y);
  float lead = a_orbit.y + t * a_orbit.z;
  float direction = sign(a_orbit.z);
  vec2 p;
  float alpha;
  float size;
  float soft;
  vec3 color;

  if (kind < 0.5) {
    float angle = a_point.x * TAU;
    p = onRing(angle, rotation);
    float trail = 0.0;
    for (int i = 0; i < 3; i++) {
      float offset = i == 0 ? a_nodes.x : (i == 1 ? a_nodes.y : a_nodes.z);
      if (offset < 50.0) {
        float behind = mod((lead + offset - angle) * direction, TAU);
        trail = max(trail, exp(-behind * 1.8));
      }
    }
    float drawn = 1.0 - smoothstep(-0.02, 0.0, a_point.x - stage(u_intro, 0.3, 0.9));
    alpha = (0.26 + 0.6 * trail) * drawn;
    size = 1.25 + trail * 0.9;
    soft = 0.0;
    color = mix(LINE, TRAIL, trail);
  } else {
    p = onRing(lead + a_point.x, rotation);
    float pulse = 0.5 + 0.5 * sin(t * 1.8 + a_point.z * 20.0);
    alpha = 0.95 * stage(u_intro, 0.85, 0.35);
    size = 12.0 + 5.0 * pulse;
    soft = 2.0;
    color = a_color;
  }

  // Keep the rings clear of the far-left edge, where the headline sits.
  alpha *= smoothstep(0.02, 0.22, p.x);
  p = parallax(p, a_orbit.w, u_pointer, u_hover, u_scroll);
  gl_Position = toClip(p);
  v_color = color;
  v_alpha = clamp(alpha, 0.0, 1.0);
  v_soft = soft;
  gl_PointSize = max(1.0, size * u_scale);
}
`;

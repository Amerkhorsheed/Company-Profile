// The per-frame uniforms every point layer's vertex shader receives.

export const frameUniforms = /* glsl */ `
uniform float u_time;    // seconds, sped up briefly while the page scrolls
uniform float u_intro;   // 0..1 over the opening assembly
uniform float u_scale;   // device pixels per artwork pixel
uniform float u_scroll;  // 0..1 as the hero leaves the viewport
uniform float u_hover;   // 0..1 how present the pointer is
uniform vec2 u_pointer;  // pointer in artwork space

varying vec3 v_color;
varying float v_alpha;
varying float v_soft;
`;

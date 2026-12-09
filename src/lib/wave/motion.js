// Time, intro, pointer and scroll state for the hero scene, eased frame by frame. No DOM, no WebGL.

const INTRO_SECONDS = 2.8;
const POINTER_EASE = 7; // per second
const HOVER_EASE = 3;
const FLOW_DECAY = 2.5;

const approach = (current, target, rate, dt) => current + (target - current) * (1 - Math.exp(-rate * dt));

export default function createMotion() {
  const state = {
    time: 0,
    intro: 0,
    pointer: [0.5, 0.5],
    pointerTarget: [0.5, 0.5],
    hover: 0,
    hoverTarget: 0,
    scroll: 0,
    flow: 0,
  };

  return {
    /** Pointer in artwork space (0..1 across the canvas), or null when it leaves. */
    setPointer(position) {
      if (!position) {
        state.hoverTarget = 0;
        return;
      }
      state.pointerTarget = [position.x, position.y];
      state.hoverTarget = position.y > -0.4 && position.y < 1.4 ? 1 : 0;
    },

    /** 0 while the hero is fully in view, 1 once it has scrolled away. Scrolling briefly speeds up the flow. */
    setScroll(progress) {
      state.flow = Math.min(3, state.flow + Math.abs(progress - state.scroll) * 30);
      state.scroll = progress;
    },

    /** Advances by `dt` seconds and returns the uniform values for this frame. */
    step(dt) {
      state.flow = approach(state.flow, 0, FLOW_DECAY, dt);
      state.time += dt * (1 + state.flow);
      state.intro = Math.min(1, state.intro + dt / INTRO_SECONDS);
      state.pointer = state.pointer.map((value, i) => approach(value, state.pointerTarget[i], POINTER_EASE, dt));
      state.hover = approach(state.hover, state.hoverTarget, HOVER_EASE, dt);
      return {
        u_time: state.time,
        u_intro: state.intro,
        u_pointer: state.pointer,
        u_hover: state.hover,
        u_scroll: state.scroll,
      };
    },
  };
}

// One oversized triangle that covers the whole canvas, for the full-screen haze pass.

export default function buildHaze() {
  return {
    count: 3,
    attributes: {
      a_position: { data: new Float32Array([-1, -1, 3, -1, -1, 3]), size: 2 },
    },
  };
}

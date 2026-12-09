// Vertex data for the orbit rings and the coloured nodes that travel on them.

const COLORS = {
  teal: [0.22, 0.78, 0.7],
  blue: [0.3, 0.52, 0.93],
  pink: [0.88, 0.42, 0.78],
  amber: [0.95, 0.72, 0.3],
};

// Ellipse: centre x/y in artwork space, radii in canvas heights. Angles in radians, speed in radians per second.
const RINGS = [
  {
    ellipse: [0.683, 0.45, 0.86, 0.3],
    rotation: -0.5,
    start: 0.6,
    speed: 0.09,
    depth: 1.3,
    nodes: [
      [0, COLORS.teal],
      [2.2, COLORS.blue],
      [3.9, COLORS.teal],
    ],
  },
  {
    ellipse: [0.6, 0.42, 1.14, 0.2],
    rotation: -0.15,
    start: 2.1,
    speed: -0.06,
    depth: 1.0,
    nodes: [
      [0, COLORS.teal],
      [2.6, COLORS.pink],
    ],
  },
  {
    ellipse: [0.42, 0.66, 1.35, 0.14],
    rotation: -0.05,
    start: 4.0,
    speed: 0.05,
    depth: 0.8,
    nodes: [
      [0, COLORS.amber],
      [3.1, COLORS.pink],
    ],
  },
];

const LINE_SAMPLES = 1500;
const NO_NODE = 99;

/** Returns { count, attributes } for the orbits shader. */
export default function buildOrbits(random = Math.random) {
  const data = { a_ellipse: [], a_orbit: [], a_nodes: [], a_point: [], a_color: [] };

  for (const ring of RINGS) {
    const offsets = [0, 1, 2].map((i) => ring.nodes[i]?.[0] ?? NO_NODE);
    const push = (point, color) => {
      data.a_ellipse.push(...ring.ellipse);
      data.a_orbit.push(ring.rotation, ring.start, ring.speed, ring.depth);
      data.a_nodes.push(...offsets);
      data.a_point.push(...point);
      data.a_color.push(...color);
    };
    for (let i = 0; i < LINE_SAMPLES; i += 1) push([i / LINE_SAMPLES, 0, random()], COLORS.teal);
    for (const [offset, color] of ring.nodes) push([offset, 1, random()], color);
  }

  const sizes = { a_ellipse: 4, a_orbit: 4, a_nodes: 3, a_point: 3, a_color: 3 };
  return {
    count: data.a_point.length / 3,
    attributes: Object.fromEntries(
      Object.entries(data).map(([name, values]) => [name, { data: new Float32Array(values), size: sizes[name] }]),
    ),
  };
}

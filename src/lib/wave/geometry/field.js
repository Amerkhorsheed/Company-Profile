// Vertex data for the dotted data field and the level-meter streaks.

const GRID = { columns: 112, rows: 40 };
const STREAKS = { columns: 48, rows: 18 };

/** Returns { count, attributes: { a_cell, a_meta } } for the field shader. */
export default function buildField(random = Math.random) {
  const cell = [];
  const meta = [];
  const fill = ({ columns, rows }, kind) => {
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        cell.push(column / (columns - 1), row / (rows - 1));
        meta.push(kind, random());
      }
    }
  };

  fill(GRID, 0);
  fill(STREAKS, 1);

  return {
    count: cell.length / 2,
    attributes: {
      a_cell: { data: new Float32Array(cell), size: 2 },
      a_meta: { data: new Float32Array(meta), size: 2 },
    },
  };
}

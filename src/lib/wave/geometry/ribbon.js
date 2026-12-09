// Vertex data for the ribbon layer: dust across three sheets, filaments along their edges, and sparkles.

const SHEETS = 3;
const DUST_COLUMNS = 340;
const DUST_STRANDS = 40;
const FILAMENT_SAMPLES = 1100;
const SPARKLES = 34;

const KIND = { dust: 0, filament: 1, sparkle: 2 };

/** Returns { count, attributes: { a_uv, a_meta } } for the ribbon shader. */
export default function buildRibbon(random = Math.random) {
  const uv = [];
  const meta = [];
  const push = (x, v, sheet, kind) => {
    uv.push(x, v);
    meta.push(sheet, kind, random());
  };

  for (let sheet = 0; sheet < SHEETS; sheet += 1) {
    for (let strand = 0; strand < DUST_STRANDS; strand += 1) {
      const v = (strand / (DUST_STRANDS - 1)) * 2 - 1;
      for (let column = 0; column < DUST_COLUMNS; column += 1) {
        push((column + random() * 0.6) / DUST_COLUMNS, v, sheet, KIND.dust);
      }
    }
    for (const edge of [-1, 1]) {
      for (let sample = 0; sample < FILAMENT_SAMPLES; sample += 1) {
        push(sample / (FILAMENT_SAMPLES - 1), edge, sheet, KIND.filament);
      }
    }
  }

  for (let i = 0; i < SPARKLES; i += 1) {
    push(0.12 + random() * 0.82, random() * 2 - 1, i % 2, KIND.sparkle);
  }

  return {
    count: uv.length / 2,
    attributes: {
      a_uv: { data: new Float32Array(uv), size: 2 },
      a_meta: { data: new Float32Array(meta), size: 3 },
    },
  };
}

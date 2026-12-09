import { fragmentShader, vertexShader } from "./shaders.js";

const COLUMNS = 220;
const STRANDS = 22;
const RIBBONS = 2;
const MAX_DPR = 1.75;

const hexToRgb = (hex) => {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "Shader compile failed");
  }
  return shader;
}

function buildPoints() {
  const count = COLUMNS * STRANDS * RIBBONS;
  const grid = new Float32Array(count * 2);
  const ribbon = new Float32Array(count);
  const seed = new Float32Array(count);
  let i = 0;
  for (let r = 0; r < RIBBONS; r += 1) {
    for (let s = 0; s < STRANDS; s += 1) {
      for (let c = 0; c < COLUMNS; c += 1) {
        grid[i * 2] = c / (COLUMNS - 1);
        grid[i * 2 + 1] = (s / (STRANDS - 1)) * 2 - 1;
        ribbon[i] = r;
        seed[i] = Math.random();
        i += 1;
      }
    }
  }
  return { count, grid, ribbon, seed };
}

function bindAttribute(gl, program, name, data, size) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, name);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
}

/**
 * Draws the animated particle ribbon into `canvas`. Framework-free: the caller owns the lifecycle.
 * Returns null when WebGL is unavailable.
 */
export default function createWaveRenderer(canvas, { colorA = "#2a6cde", colorB = "#68c5b8" } = {}) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
  gl.linkProgram(program);
  gl.useProgram(program);

  const points = buildPoints();
  bindAttribute(gl, program, "a_grid", points.grid, 2);
  bindAttribute(gl, program, "a_ribbon", points.ribbon, 1);
  bindAttribute(gl, program, "a_seed", points.seed, 1);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const u = {
    time: uniform("u_time"),
    aspect: uniform("u_aspect"),
    dpr: uniform("u_dpr"),
    pointer: uniform("u_pointer"),
  };
  gl.uniform3fv(uniform("u_colorA"), hexToRgb(colorA));
  gl.uniform3fv(uniform("u_colorB"), hexToRgb(colorB));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const pointer = { x: 2, y: 2, targetX: 2, targetY: 2 };
  let frame = 0;
  let elapsed = 0;
  let last = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const width = Math.round(canvas.clientWidth * dpr);
    const height = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform1f(u.aspect, width / Math.max(1, height));
    gl.uniform1f(u.dpr, dpr);
  }

  function draw(now) {
    const delta = last ? Math.min(now - last, 50) : 16;
    last = now;
    elapsed += delta / 1000;
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;
    gl.uniform1f(u.time, elapsed);
    gl.uniform2f(u.pointer, pointer.x, pointer.y);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, points.count);
    frame = requestAnimationFrame(draw);
  }

  return {
    resize,
    start() {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    /** Pointer position in clip space (-1..1); pass null to release. */
    setPointer(position) {
      pointer.targetX = position ? position.x : 2;
      pointer.targetY = position ? position.y / 1.6 : 2;
    },
    destroy() {
      cancelAnimationFrame(frame);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

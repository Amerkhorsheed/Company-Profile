// Minimal WebGL 1 plumbing: compile a program, upload its static buffers, and draw it with named uniforms.

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "Shader compile failed");
  }
  return shader;
}

function link(gl, vertex, fragment) {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Program link failed");
  }
  return program;
}

/**
 * A drawable layer: one program plus its static vertex buffers.
 * `draw(values)` sets every uniform in `values` that the program uses (numbers or 2-element arrays).
 */
export function createLayer(gl, { vertex, fragment, geometry, mode }) {
  const program = link(gl, vertex, fragment);
  const attributes = Object.entries(geometry.attributes)
    .map(([name, { data, size }]) => {
      const location = gl.getAttribLocation(program, name);
      if (location < 0) return null;
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return { location, buffer, size };
    })
    .filter(Boolean);
  const uniforms = new Map();
  const locate = (name) => {
    if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name));
    return uniforms.get(name);
  };

  return {
    draw(values) {
      gl.useProgram(program);
      for (const [name, value] of Object.entries(values)) {
        const location = locate(name);
        if (!location) continue;
        if (typeof value === "number") gl.uniform1f(location, value);
        else gl.uniform2f(location, value[0], value[1]);
      }
      for (const { location, buffer, size } of attributes) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
      }
      gl.drawArrays(mode, 0, geometry.count);
      for (const { location } of attributes) gl.disableVertexAttribArray(location);
    },
  };
}

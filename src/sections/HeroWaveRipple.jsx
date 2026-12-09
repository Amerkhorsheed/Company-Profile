"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Opaque collage files include black artboard padding. Clip to the source
// outlines so the page background shows through around each illustration.
const collageClips = {
  "strato-software": `
    48.02% 0%, 47.78% 3.08%, 40.6% 15.71%, 38.92% 16.35%, 38.86% 20.17%, 35.27% 26.75%,
    35.27% 28.34%, 36.53% 29.09%, 55.15% 62.74%, 55.45% 65.82%, 57.43% 66.67%,
    59.16% 69.75%, 59.16% 70.91%, 59.82% 72.51%, 60.9% 72.82%, 63.65% 77.71%,
    63.77% 78.98%, 64.43% 79.09%, 65.63% 81.1%, 75.81% 99.15%, 75.81% 100%, 0% 100%,
    0% 0%
  `,
  "market-focus": `
    50.9% 0%, 51.02% 3.61%, 57.89% 15.73%, 59.63% 16.47%, 59.69% 20.51%, 61.48% 23.8%,
    62.08% 23.91%, 62.38% 27.1%, 61.3% 27.63%, 42.64% 61.32%, 42.22% 64.93%,
    40.25% 65.67%, 39.47% 66.95%, 39.35% 68.12%, 38.76% 68.33%, 37.26% 70.99%,
    23.03% 97.77%, 22.73% 100%, 100% 100%, 100% 0%
  `,
  "web-applications": `
    65.13% 0%, 65.25% 1.06%, 71.89% 12.65%, 73.44% 13.39%, 73.33% 17.85%, 71.53% 18.17%,
    69.8% 21.04%, 46.59% 62.91%, 46.23% 63.87%, 46.17% 66.52%, 44.68% 66.74%,
    43.66% 68.12%, 26.14% 99.15%, 26.14% 100%, 100% 100%, 100% 0%
  `,
  "product-design": `
    34.73% 0%, 34.19% 1.8%, 28.02% 13.16%, 26.35% 13.8%, 26.41% 18.05%, 28.5% 18.68%,
    32.46% 25.37%, 53.29% 63.06%, 53.77% 64.44%, 53.83% 66.88%, 55.33% 67.2%,
    56.29% 68.58%, 73.35% 99.15%, 73.35% 100%, 0% 100%, 0% 0%
  `,
  "cybersecurity": `
    65.25% 0%, 65.25% 0.74%, 72.13% 12.96%, 73.5% 13.5%, 73.33% 18.07%, 71.41% 18.7%,
    46.41% 63.12%, 46.11% 66.42%, 44.32% 66.95%, 27.39% 97.02%, 26.26% 99.15%,
    26.26% 100%, 100% 100%, 100% 0%
  `,
  "network-systems": `
    65.13% 0%, 65.13% 0.74%, 72.07% 12.86%, 72.07% 14.45%, 71.17% 15.2%, 60.89% 33.79%,
    60.29% 36.45%, 58.97% 37.3%, 47.13% 58.87%, 46.41% 61.11%, 45.81% 61.42%,
    43.84% 64.93%, 42.64% 67.91%, 42.7% 71.41%, 40.43% 72.16%, 25.48% 99.15%, 25.48% 100%,
    100% 100%, 100% 0%
  `,
  "data-centers": `
    34.69% 0%, 34.69% 0.74%, 27.75% 12.96%, 26.5% 13.39%, 26.67% 17.75%, 28.47% 18.49%,
    52.93% 61.96%, 53.83% 63.97%, 53.89% 66.31%, 55.8% 67.16%, 73.86% 99.15%, 73.86% 100%,
    0% 100%, 0% 0%
  `,
  "facility-systems": `
    65.19% 0%, 65.19% 0.74%, 71.59% 12.01%, 72.31% 13.07%, 73.39% 13.39%, 73.27% 17.64%,
    71.47% 18.28%, 46.83% 62.38%, 46.17% 63.76%, 46.05% 66.31%, 44.08% 67.27%,
    26.14% 99.15%, 26.14% 100%, 100% 100%, 100% 0%
  `,
  "point-of-sale": `
    65.07% 0%, 65.07% 0.74%, 71.53% 11.9%, 72.31% 12.96%, 73.39% 13.18%, 73.33% 17.64%,
    71.83% 17.85%, 71.11% 18.7%, 46.41% 63.44%, 46.11% 66.52%, 44.26% 67.27%,
    26.14% 99.15%, 26.14% 100%, 100% 100%, 100% 0%
  `,
  "cashless-arcade": `
    65.31% 0%, 65.37% 0.96%, 72.13% 12.75%, 73.5% 13.39%, 73.33% 17.75%, 71.47% 18.38%,
    46.41% 63.34%, 46.17% 66.42%, 44.44% 66.84%, 43.9% 67.59%, 37.2% 80.13%,
    32.42% 87.99%, 31.76% 89.48%, 31.76% 90.54%, 30.86% 90.97%, 30.44% 92.35%,
    29.96% 92.45%, 27.57% 96.71%, 26.26% 99.15%, 26.26% 100%, 100% 100%, 100% 0%
  `,
  "queue-management": `
    63.89% 0%, 63.89% 0.74%, 71.44% 14.12%, 73.35% 14.65%, 73.35% 17.52%, 71.5% 18.15%,
    62.99% 32.91%, 46.83% 62.53%, 46.29% 63.8%, 46.23% 66.45%, 44.79% 66.67%,
    44.01% 67.52%, 26.23% 99.15%, 26.23% 100%, 100% 100%, 100% 0%
  `,
  "dmx-lighting": `
    65.01% 0%, 65.01% 0.74%, 71.59% 12.22%, 73.39% 13.18%, 73.27% 17.53%, 71.41% 17.96%,
    70.1% 20.09%, 46.53% 63.02%, 46.17% 66.63%, 44.38% 67.16%, 26.32% 99.15%, 26.32% 100%,
    100% 100%, 100% 0%
  `,
  "smart-fountains": `
    50.9% 0%, 50.96% 3.61%, 57.72% 15.62%, 59.75% 16.58%, 59.87% 21.15%, 64.71% 29.86%,
    64.71% 31.46%, 49.28% 59.4%, 48.8% 60.79%, 48.74% 63.97%, 46.95% 64.51%,
    45.39% 67.06%, 29.67% 95.96%, 28.89% 97.77%, 28.71% 100%, 100% 100%, 100% 0%
  `,
  "brand-identity": `
    45.68% 0%, 46.2% 1.67%, 45.94% 4.17%, 39.22% 16.48%, 36.93% 17.22%, 36.82% 19.72%,
    34.95% 23.52%, 34.95% 24.91%, 35.78% 25.19%, 36.82% 26.94%, 50.73% 54.35%,
    51.25% 56.02%, 51.25% 58.98%, 52.6% 59.07%, 53.7% 60.65%, 73.49% 97.13%,
    74.01% 98.24%, 74.17% 100%, 0% 100%, 0% 0%
  `,
};

const collageStyles = Object.entries(collageClips)
  .map(([name, outline]) => `
    body.has-page-plasma img[src*="/${name}"] {
      clip-path: polygon(${outline});
    }
  `)
  .join("\n");

const pageStyles = `
  body.has-page-plasma {
    isolation: isolate;
  }

  body.has-page-plasma :is(.has-menu, main, .division, .erp-section, .ecosystem) {
    background: transparent;
  }

  body.has-page-plasma :is(
    .contents, .erp-panel, .solution-panel, .cyber-panel, .contact
  ) {
    background: rgb(2 7 15 / 28%);
  }

  body.has-page-plasma .site-header {
    background: rgb(1 5 12 / 83%);
  }

  body.has-page-plasma .detail-art {
    background-color: transparent;
  }

  body.has-page-plasma :is(
    .hero-wave, .hero-atmosphere, .contents-wave, .section-wave,
    .solutions-wave, .why-techno__wave, .contact-wave
  ),
  body.has-page-plasma .erp-panel::before {
    visibility: hidden;
  }

  ${collageStyles}
`;

const VERTEX_SHADER = `
  attribute vec2 aPosition;

  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uInfluence;
  uniform float uTime;

  vec2 hash(vec2 cell) {
    vec2 value = vec2(dot(cell, vec2(127.1, 311.7)),
                      dot(cell, vec2(269.5, 183.3)));
    return fract(sin(value) * 43758.5453);
  }

  vec2 filaments(vec2 position, float time) {
    vec2 baseCell = floor(position);
    vec2 point = fract(position);
    float first = 8.0;
    float second = 8.0;
    float third = 8.0;
    vec2 firstVector = vec2(0.0);
    vec2 secondVector = vec2(0.0);

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 cell = vec2(float(x), float(y));
        vec2 random = hash(baseCell + cell);
        vec2 seed = 0.23 + 0.54 * random
                  + 0.12 * sin(time * vec2(0.59, 0.47) + random * 6.283);
        vec2 delta = cell + seed - point;
        float distanceSquared = dot(delta, delta);

        if (distanceSquared < first) {
          third = second;
          second = first;
          secondVector = firstVector;
          first = distanceSquared;
          firstVector = delta;
        } else if (distanceSquared < second) {
          third = second;
          second = distanceSquared;
          secondVector = delta;
        } else {
          third = min(third, distanceSquared);
        }
      }
    }

    float edge = (second - first) / max(0.1, 2.0 * length(secondVector - firstVector));
    return vec2(edge, third - first);
  }

  float stars(vec2 position, float scale, float threshold, float time) {
    vec2 space = position * scale;
    vec2 cell = floor(space);
    vec2 random = hash(cell + 71.4);
    vec2 center = 0.19 + random * 0.62;
    float distanceToStar = length(fract(space) - center);
    float core = 1.0 - smoothstep(0.010, 0.057, distanceToStar);
    float glow = exp(-distanceToStar * 32.0) * 0.29;
    float twinkle = 0.72 + 0.28 * sin(time * 1.4 + random.y * 57.0);
    return step(threshold, random.x) * (core + glow) * twinkle;
  }

  void main() {
    vec2 pixel = gl_FragCoord.xy / uResolution;
    vec2 position = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
    float time = uTime;

    vec2 toPointer = position - uPointer;
    float proximity = exp(-dot(toPointer, toPointer) * 3.2) * uInfluence;
    vec2 bend = vec2(-toPointer.y, toPointer.x) * (0.33 * proximity);
    bend -= uPointer * (0.21 * uInfluence + 0.17 * proximity);

    vec2 flow = position + bend;
    flow += 0.024 * vec2(sin(time * 0.31), cos(time * 0.26));
    vec2 warp = vec2(
      sin(flow.y * 5.1 + flow.x * 2.0 + time * 0.56)
        + 0.44 * sin(flow.y * 9.5 - flow.x * 4.1 - time * 0.38),
      sin(flow.x * 4.4 - flow.y * 1.2 - time * 0.45)
        + 0.45 * sin(flow.x * 8.2 + flow.y * 3.2 + time * 0.31)
    );
    vec2 field = flow * 1.64 + warp * 0.30 + vec2(2.71, 1.87);
    vec2 features = filaments(field, time);
    float edge = features.x;
    float junction = exp(-12.0 * features.y);
    float current = 0.5 + 0.5 * sin(flow.x * 11.6 + flow.y * 9.2
                  + 2.1 * sin(flow.y * 5.0) - time * 2.8);
    float flare = pow(current, 9.0);
    float variation = 0.36 + 0.64 * (0.5 + 0.5 * sin(field.x * 3.0 - field.y * 2.5));
    float brightness = variation * (0.23 + 0.84 * flare)
                     + junction * (0.56 + 0.52 * flare);

    float core = exp(-edge * 160.0);
    float glow = exp(-edge * 43.0);
    float haze = exp(-edge * 13.0);
    float split = abs(edge - (0.012 + 0.008 * sin(field.y * 8.0 - time * 1.4)));
    float secondary = exp(-split * 220.0) * (0.08 + 0.20 * flare);
    float flareBloom = junction * (0.34 + 0.54 * flare) * exp(-edge * 36.0);
    float hotPoint = flare * (0.25 + 0.55 * variation) + junction * 0.82;

    const vec3 blue = vec3(43.0, 108.0, 223.0) / 255.0;
    const vec3 mint = vec3(90.0, 216.0, 197.0) / 255.0;
    float hue = 0.5 + 0.5 * sin(field.x * 2.8 - field.y * 1.65 + time * 0.32);
    vec3 filament = mix(blue, mint, smoothstep(0.20, 0.80, hue));
    vec3 bloom = filament * filament;

    vec3 color = vec3(0.005, 0.010, 0.025);
    color += vec3(0.009, 0.021, 0.047)
           * exp(-dot(position + vec2(0.30, -0.07), position + vec2(0.30, -0.07)) * 2.0);
    color += vec3(0.53, 0.60, 0.86) * stars(position, 45.0, 0.966, time) * 0.45;
    color += vec3(0.70, 0.86, 0.94) * stars(position + 6.7, 23.0, 0.970, time) * 0.75;
    color += bloom * haze * brightness * 0.35;
    color += filament * glow * brightness * 0.42;
    color += filament * (core * brightness * 0.94 + secondary);
    color += filament * flareBloom;
    color += bloom * exp(-edge * 27.0) * hotPoint * hotPoint;
    color += mix(filament, vec3(0.91, 1.0, 1.0), 0.72)
           * core * (0.15 + 2.15 * hotPoint * hotPoint);

    float vignette = 1.0 - 0.47 * smoothstep(0.30, 0.80, length(pixel - 0.5));
    gl_FragColor = vec4(1.0 - exp(-color * vignette * 1.31), 1.0);
  }
`;

const canvasStyle = {
  position: "fixed",
  inset: 0,
  zIndex: -1,
  width: "100%",
  height: "100%",
  display: "block",
  visibility: "hidden",
  pointerEvents: "none",
};

function createPlasma(canvas) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return null;

  function compile(type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  const vertex = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();

  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    if (program) gl.deleteProgram(program);
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  const buffer = gl.createBuffer();
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) || !buffer) {
    if (buffer) gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const resolution = gl.getUniformLocation(program, "uResolution");
  const time = gl.getUniformLocation(program, "uTime");
  const pointer = gl.getUniformLocation(program, "uPointer");
  const influence = gl.getUniformLocation(program, "uInfluence");

  return {
    resize(width, height) {
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolution, width, height);
    },
    draw(seconds, x, y, strength) {
      gl.uniform1f(time, seconds);
      gl.uniform2f(pointer, x, y);
      gl.uniform1f(influence, strength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

function PlasmaCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 860px)");
    let plasma = createPlasma(canvas);
    let frame = 0;
    let needsResize = true;
    let previousTime = null;
    let seconds = 0;
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastInput = -Infinity;
    let strength = 0;

    function start() {
      if (!frame && plasma && !document.hidden) {
        frame = requestAnimationFrame(render);
      }
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = null;
    }

    function render(now) {
      frame = 0;
      if (!plasma || document.hidden) return;

      if (needsResize) {
        const { clientWidth: width, clientHeight: height } = canvas;
        if (!width || !height) return;
        // The soft glow can be upscaled from a smaller buffer on phones.
        const pixelBudget = compact.matches ? 220000 : 1400000;
        const pixelRatio = Math.min(
          window.devicePixelRatio || 1,
          compact.matches ? 1 : 1.35,
          Math.sqrt(pixelBudget / (width * height)),
        );
        canvas.width = Math.max(1, Math.round(width * pixelRatio));
        canvas.height = Math.max(1, Math.round(height * pixelRatio));
        plasma.resize(canvas.width, canvas.height);
        needsResize = false;
      }

      if (motion.matches) {
        plasma.draw(0, 0, 0, 0);
      } else {
        const delta = previousTime === null ? 1 / 60 : Math.min((now - previousTime) / 1000, 0.05);
        previousTime = now;
        seconds += delta;
        const ease = 1 - Math.exp(-delta / 0.15);
        const activity = Math.exp(-Math.max(0, now - lastInput - 110) / 430);
        pointerX += (targetX - pointerX) * ease;
        pointerY += (targetY - pointerY) * ease;
        strength += (activity - strength) * ease;
        plasma.draw(seconds, pointerX, pointerY, strength);
        start();
      }

      if (canvas.style.visibility !== "visible") {
        canvas.style.visibility = "visible";
        document.body.classList.add("has-page-plasma");
      }
    }

    function move(event) {
      if (motion.matches || event.pointerType !== "mouse") return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.height) return;

      targetX = (event.clientX - bounds.left - bounds.width * 0.5) / bounds.height;
      targetY = (bounds.top + bounds.height * 0.5 - event.clientY) / bounds.height;
      lastInput = performance.now();
    }

    function release() {
      lastInput = -Infinity;
    }

    function resize() {
      needsResize = true;
      start();
    }

    function restore() {
      plasma = createPlasma(canvas);
      resize();
    }

    function loseContext(event) {
      event.preventDefault();
      stop();
      canvas.style.visibility = "hidden";
      document.body.classList.remove("has-page-plasma");
      plasma = null;
    }

    function updateVisibility() {
      if (document.hidden) stop();
      else start();
    }

    function updateMotion() {
      release();
      strength = 0;
      stop();
      start();
    }

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    canvas.addEventListener("webglcontextlost", loseContext);
    canvas.addEventListener("webglcontextrestored", restore);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", updateVisibility);
    motion.addEventListener("change", updateMotion);
    window.addEventListener("resize", resize);
    start();

    return () => {
      stop();
      plasma?.dispose();
      canvas.style.visibility = "hidden";
      document.body.classList.remove("has-page-plasma");
      sizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", loseContext);
      canvas.removeEventListener("webglcontextrestored", restore);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
      document.removeEventListener("visibilitychange", updateVisibility);
      motion.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <style>{pageStyles}</style>
      <canvas
        ref={canvasRef}
        className="page-plasma"
        style={canvasStyle}
        aria-hidden="true"
      />
    </>
  );
}

export default function HeroWaveRipple({ children }) {
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  return (
    <>
      <div className="hero-wave" aria-hidden="true" style={{ inset: 0 }}>
        {children}
      </div>
      {portalTarget && createPortal(<PlasmaCanvas />, portalTarget)}
    </>
  );
}

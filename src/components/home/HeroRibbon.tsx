"use client";

import { useEffect, useRef } from "react";

/**
 * The colour ribbon behind the homepage hero (DESIGN.md, Stripe look, 18 December 2026): a sheet that bends and turns
 * slowly, drawn with WebGL and no library. Ported from Noel's own cyberverto.com ribbon, recoloured to his orange.
 * Decorative and hidden from assistive technology. It draws only while on screen and the tab is visible; with reduced
 * motion it draws one still frame. Without WebGL the CSS fallback in nd-stripe.css (.nd-ribbon) shows instead.
 */
const ALONG = 180;
const ACROSS = 48;

const VERTEX = `
attribute vec2 uv;
uniform float time;
uniform float aspect;
uniform float across;
varying vec2 vUv;
varying float vTurn;
void main() {
  float s = uv.x;
  float v = uv.y - 0.5;
  vec2 a = mix(vec2(0.52, 1.42), vec2(-0.25, 0.30), across);
  vec2 b = mix(vec2(0.80, 0.46), vec2(0.50, 0.28), across);
  vec2 c = mix(vec2(1.18, -0.40), vec2(1.25, 0.92), across);
  vec2 p = mix(mix(a, b, s), mix(b, c, s), s);
  vec2 along = normalize(mix(b - a, c - b, s) * vec2(aspect, 1.0));
  vec2 side = vec2(-along.y, along.x);
  float turn = -0.5 + 3.1 * s + 0.16 * sin(time * 0.32 + s * 3.0) + v * (1.35 + 0.5 * sin(time * 0.21));
  float width = mix(1.0, 0.62, smoothstep(0.0, 0.9, s)) * mix(1.0, 0.62, across);
  float ripple = 0.018 * sin(s * 9.0 + v * 5.0 - time * 0.5);
  vec2 offset = side * (v * width * cos(turn) + ripple);
  offset += along * v * 0.34 * sin(turn);
  p += offset * vec2(1.0 / aspect, 1.0);
  gl_Position = vec4(p * 2.0 - 1.0, -v * sin(turn) * 0.6, 1.0);
  vUv = uv;
  vTurn = turn;
}`;

const FRAGMENT = `
precision highp float;
varying vec2 vUv;
varying float vTurn;
uniform float time;
float hash(float n) { return fract(sin(n) * 43758.5453); }
float noise(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }
vec3 ramp(float t) {
  vec3 cream = vec3(1.0, 0.86, 0.70);
  vec3 lilac = vec3(0.80, 0.66, 1.0);
  vec3 pink = vec3(0.98, 0.52, 0.78);
  vec3 coral = vec3(1.0, 0.44, 0.38);
  vec3 orange = vec3(1.0, 0.48, 0.10);
  vec3 amber = vec3(1.0, 0.74, 0.30);
  if (t < 0.18) return mix(cream, lilac, t / 0.18);
  if (t < 0.40) return mix(lilac, pink, (t - 0.18) / 0.22);
  if (t < 0.60) return mix(pink, coral, (t - 0.40) / 0.20);
  if (t < 0.78) return mix(coral, orange, (t - 0.60) / 0.18);
  return mix(orange, amber, (t - 0.78) / 0.22);
}
void main() {
  float t = clamp(vUv.y + 0.07 * sin(vUv.x * 5.0 + time * 0.22) + 0.12 * (vUv.x - 0.4), 0.0, 1.0);
  vec3 color = ramp(t);
  float edge = 1.0 - abs(cos(vTurn));
  color = mix(color, vec3(0.83, 0.27, 0.0), smoothstep(0.72, 1.0, edge) * 0.55);
  float thread = noise(vUv.y * 240.0 + vUv.x * 3.0) * 0.6 + noise(vUv.y * 70.0 - vUv.x * 5.0) * 0.4;
  color += (thread - 0.5) * 0.10;
  color = mix(color, vec3(1.0), smoothstep(0.80, 1.0, noise(vUv.y * 16.0 + vUv.x * 1.6 + time * 0.08)) * 0.30);
  float alpha = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.985, vUv.y);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

type Scene = {
  gl: WebGLRenderingContext;
  count: number;
  time: WebGLUniformLocation | null;
  aspect: WebGLUniformLocation | null;
  across: WebGLUniformLocation | null;
};

function createScene(canvas: HTMLCanvasElement): Scene | null {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const points: number[] = [];
  for (let i = 0; i <= ALONG; i++) for (let j = 0; j <= ACROSS; j++) points.push(i / ALONG, j / ACROSS);
  const index: number[] = [];
  const row = ACROSS + 1;
  for (let i = 0; i < ALONG; i++) {
    for (let j = 0; j < ACROSS; j++) {
      const a = i * row + j;
      index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return {
    gl,
    count: index.length,
    time: gl.getUniformLocation(program, "time"),
    aspect: gl.getUniformLocation(program, "aspect"),
    across: gl.getUniformLocation(program, "across"),
  };
}

export default function HeroRibbon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const scene = createScene(canvas);
    canvas.parentElement?.classList.toggle("is-drawn", Boolean(scene));
    if (!scene) return;
    const { gl, count, time, aspect, across } = scene;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let clock = 6;
    let last = 0;
    let frame = 0;
    let visible = false;

    const draw = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const w = Math.round(width * ratio);
      const h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(time, clock);
      gl.uniform1f(aspect, width / height);
      gl.uniform1f(across, window.innerWidth < 1024 ? 1 : 0);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    };
    const tick = (now: number) => {
      clock += last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !still && !document.hidden) frame = requestAnimationFrame(tick);
    };

    draw();
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className="nd-ribbon" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

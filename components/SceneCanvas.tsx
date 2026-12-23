"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Scene } from "@/lib/scenes";
import { FRAGMENT, VERTEX } from "@/lib/sceneShader";

interface Props {
  scenes: Scene[];
  index?: number;
  /** The photo fills the whole block instead of melting into a colour field. */
  full?: boolean;
  paused?: boolean;
}

const MELT_MS = 1700;
const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const ease = (x: number) => x * x * (3 - 2 * x);

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Photos with weather, drawn with WebGL. A plain photo sits underneath, so the
 * block still looks right before the canvas starts or if WebGL is missing.
 */
export const SceneCanvas = ({ scenes, index = 0, full = false, paused = false }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(index);
  const pausedRef = useRef(paused);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = index;
    pausedRef.current = paused;
    wake.current();
  }, [index, paused]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    const program = gl && compile(gl);
    if (!gl || !program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = Object.fromEntries(
      "uA uB uRes uMouse uFocusA uFocusB uAspectA uAspectB uMix uTime uRipple uFull uColorA uColorB uWeatherA uWeatherB"
        .split(" ")
        .map((name) => [name, at(name)]),
    );

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const textures: ({ texture: WebGLTexture; aspect: number } | undefined)[] = [];
    const loading = new Set<number>();
    let disposed = false;

    const load = (i: number) => {
      if (loading.has(i)) return;
      loading.add(i);
      const image = new window.Image();
      image.onload = () => {
        if (disposed) return;
        const texture = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
        for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
          gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        textures[i] = { texture, aspect: image.width / image.height };
        start();
      };
      image.src = `/_next/image?url=${encodeURIComponent(scenes[i].src)}&w=1200&q=75`;
    };

    let from = target.current;
    let to = target.current;
    let mix = 1;
    let meltStart = 0;
    let clock = 12;
    let last = 0;
    let frame = 0;
    let visible = true;
    let ripple = 0;
    const mouse = [0.7, 0.4];

    const bind = (unit: number, i: number, side: "A" | "B") => {
      const { focus, color, weather: w } = scenes[i];
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, textures[i]!.texture);
      gl.uniform1i(u[`u${side}`], unit);
      gl.uniform1f(u[`uAspect${side}`], textures[i]!.aspect);
      gl.uniform2f(u[`uFocus${side}`], ...focus);
      gl.uniform3fv(u[`uColor${side}`], rgb(color));
      gl.uniform4f(u[`uWeather${side}`], w.snow ?? 0, w.rain ?? 0, w.embers ?? 0, w.dust ?? 0);
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !visible) return;
      const dt = Math.min(now - last, 60);
      last = now;
      if (!calm && !pausedRef.current) clock += dt / 1000;

      if (mix >= 1 && target.current !== to) {
        if (textures[target.current]) {
          from = to;
          to = target.current;
          mix = calm ? 1 : 0;
          meltStart = now;
        } else load(target.current);
      }
      if (mix < 1) mix = Math.min(1, (now - meltStart) / MELT_MS);
      if (!textures[to]) return load(to);

      const scale = Math.min(devicePixelRatio, 1.5);
      const width = Math.round(canvas.clientWidth * scale);
      const height = Math.round(canvas.clientHeight * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }

      bind(0, textures[from] ? from : to, "A");
      bind(1, to, "B");
      gl.uniform2f(u.uRes, width, height);
      gl.uniform2f(u.uMouse, mouse[0], mouse[1]);
      gl.uniform1f(u.uMix, mix >= 1 ? 1 : ease(mix));
      gl.uniform1f(u.uTime, clock);
      gl.uniform1f(u.uRipple, ripple);
      gl.uniform1f(u.uFull, full ? 1 : 0);
      ripple *= 0.96;
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
      load((to + 1) % scenes.length);

      if ((!calm && !pausedRef.current) || mix < 1 || ripple > 0.01) start();
    };
    const start = () => {
      if (!frame && !disposed) frame = requestAnimationFrame(draw);
    };
    wake.current = start;

    const onMove = (e: PointerEvent) => {
      if (calm || e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      mouse[0] = (e.clientX - box.left) / box.width;
      mouse[1] = (e.clientY - box.top) / box.height;
      ripple = Math.min(1, ripple + Math.hypot(e.movementX, e.movementY) / 160);
      start();
    };
    const host = canvas.parentElement!.parentElement!;
    host.addEventListener("pointermove", onMove);
    const resize = new ResizeObserver(start);
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    seen.observe(canvas);
    const onLost = () => (canvas.style.opacity = "0");
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
      resize.disconnect();
      seen.disconnect();
      textures.forEach((t) => t && gl.deleteTexture(t.texture));
      gl.deleteProgram(program);
    };
  }, [scenes, full]);

  const { src, focus, color } = scenes[index];
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: color }}
    >
      <div className={full ? "absolute inset-0" : "scene-still absolute max-md:inset-x-0 max-md:top-0 max-md:h-[68%] md:inset-y-0 md:right-0 md:w-[66%]"}>
        <Image
          src={src}
          alt=""
          fill
          priority
          sizes={full ? "100vw" : "(min-width: 768px) 66vw, 100vw"}
          className="object-cover"
          style={{ objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%` }}
        />
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 size-full opacity-0 transition-opacity duration-700" />
    </div>
  );
};

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const pauseKey = "navines:home-motion-paused";

// Two ribbons share a moving spine. Each filament bends around it independently.
function drawField(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, px: number, py: number) {
  ctx.fillStyle = "#060908";
  ctx.fillRect(0, 0, w, h);
  const samples = w < 520 ? 72 : 112;
  const strands = w < 520 ? 35 : 55;
  for (let layer = 0; layer < 2; layer++) {
    const phase = time * .68 + layer * 1.9;
    const spine = Array.from({ length: samples + 1 }, (_, j) => {
      const u = j / samples;
      const envelope = Math.sin(Math.PI * u);
      const twist = u * 8.8 + phase + .8 * Math.sin(u * 4 - time * .58);
      return {
        x: w * (-.16 + 1.37 * u + envelope * (.145 * Math.sin(u * 8.3 + phase * .65) + .045 * px)),
        y: h * (.55 + .19 * Math.sin(u * 6.4 - phase) + .12 * Math.sin(u * 9 + phase * .61) + envelope * .08 * py),
        dx: w * envelope * .135 * Math.sin(twist),
        dy: h * (.075 + .18 * envelope) * Math.cos(twist),
        curl: h * .085 * envelope * Math.sin(u * 5.7 - phase),
      };
    });
    const ink = ctx.createLinearGradient(0, h * .8, w, h * .2);
    const colors = layer ? ["#6c9695", "#edfff8", "#60ecb0", "#bafceb", "#527f71"] : ["#385e5b", "#72adab", "#a0c6cd", "#487f79", "#19372d"];
    colors.forEach((color, j) => ink.addColorStop(j / 4, color));
    ctx.strokeStyle = ink;
    for (let i = 0; i < strands; i++) {
      const v = 2 * i / (strands - 1) - 1;
      const bow = 1 - v * v;
      ctx.globalAlpha = .42 + .53 * Math.pow(Math.cos(v * 3.3 - phase * .45), 2);
      ctx.lineWidth = i % 9 === 0 ? 1.5 : .85;
      ctx.beginPath();
      for (let j = 0; j <= samples; j++) {
        const p = spine[j];
        const x = p.x + v * p.dx, y = p.y + v * p.dy + bow * p.curl;
        if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    // Short, tapered highlights travel along the strands without flashing.
    for (let k = 0; k < 3; k++) {
      const v = -.72 + k * .62;
      const head = Math.floor(((time * .135 + k / 3 + layer * .14) % 1) * (samples + 12));
      for (let tail = 0; tail < 10; tail++) {
        const j = head - tail;
        if (j < 1 || j > samples) continue;
        const a = spine[j - 1], b = spine[j];
        ctx.globalAlpha = (1 - tail / 10) * .9;
        ctx.strokeStyle = layer ? "#edfff7" : "#8cc4c1";
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(a.x + v * a.dx, a.y + v * a.dy + (1 - v*v) * a.curl);
        ctx.lineTo(b.x + v * b.dx, b.y + v * b.dy + (1 - v*v) * b.curl);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
}

export function SignalField({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toggle = useRef<() => void>(() => {});
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest("section");
    if (!canvas || !hero || !window.IntersectionObserver || !window.ResizeObserver) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    let stop = false;
    try { stop = localStorage.getItem(pauseKey) === "1"; } catch { /* Optional preference. */ }
    setPaused(stop);
    let visible = false, frame = 0, last = 0, time = 1.3;
    let width = 0, height = 0, px = 0, py = 0, tx = 0, ty = 0;
    const paint = () => { if (visible && !pref.matches && !document.hidden && width && height) drawField(ctx, width, height, time, px, py); };
    const loop = (now: number) => {
      if (!last || now - last >= 1000 / 30 - 1) {
        if (last) time += Math.min(.1, (now - last) / 1000);
        last = now;
        px += (tx - px) * .095; py += (ty - py) * .095;
        paint();
      }
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(frame); last = 0;
      if (visible && !pref.matches && !document.hidden) {
        paint();
        if (!stop) frame = requestAnimationFrame(loop);
      }
    };
    const resize = () => {
      width = canvas.clientWidth; height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio || 1, 1.5, 1600 / Math.max(1, width));
      canvas.width = Math.max(1, Math.round(width * scale)); canvas.height = Math.max(1, Math.round(height * scale));
      ctx.setTransform(scale, 0, 0, scale, 0, 0); paint();
    };
    const point = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      tx = 2 * (event.clientX - box.left) / box.width - 1; ty = 2 * (event.clientY - box.top) / box.height - 1;
    };
    const reset = () => { tx = 0; ty = 0; };
    toggle.current = () => {
      stop = !stop; setPaused(stop);
      try { if (stop) localStorage.setItem(pauseKey, "1"); else localStorage.removeItem(pauseKey); } catch { /* The session still works. */ }
      sync();
    };
    const sizeObserver = new ResizeObserver(resize);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    resize(); sizeObserver.observe(canvas); observer.observe(hero);
    hero.addEventListener("pointermove", point); hero.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", sync); pref.addEventListener("change", sync);
    setReady(true);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); sizeObserver.disconnect();
      hero.removeEventListener("pointermove", point); hero.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", sync); pref.removeEventListener("change", sync);
    };
  }, []);
  const label = paused ? "הפעלת תנועת הרקע" : "עצירת תנועת הרקע";
  return <>
    <div className="home-hero-media" aria-hidden="true">{children}<canvas ref={canvasRef} /></div>
    <button type="button" className="hero-motion-control" hidden={!ready} aria-label={label} title={label} onClick={() => toggle.current()}>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M4 2.5v11L13 8z" /> : <path d="M4 3h3v10H4zm5 0h3v10H9z" />}
      </svg>
    </button>
  </>;
}

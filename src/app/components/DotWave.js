"use client";

import { useEffect, useRef } from "react";

function drawWave(ctx, width, height, time) {
  const { sin, cos, PI } = Math;
  const drift = 0.24 * sin(time / 4000);
  const lift = 0.24 * cos(time / 4000);
  const stacked = width <= 760;
  // Dip below the download buttons as the two columns get closer.
  const clearance = Math.max(0.035, (1100 - width) / 2600);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "white";
  for (let row = 1; row < 40; row++) {
    const depth = row / 40;
    const gap = 8 + 2.7 * depth;
    const start = (width / 2) % gap - gap;
    ctx.globalAlpha = 0.78 * sin(PI * depth) ** 0.7;
    ctx.beginPath();
    for (let x = start; x < width + 1; x += gap) {
      const u = x / width;
      // On narrow screens the wave wraps around the centered phone.
      const y = stacked
        ? 0.65 + 0.26 * depth - 0.115 * u
          + 0.075 * sin(8 * u - 1.1 - 2 * depth + drift)
          - 0.04 * cos(5.1 * u + 3 * depth + lift)
        : 0.71 + 0.3 * depth - 0.26 * u
          + clearance * (1 - depth) * (1 - u)
          + 0.096 * sin(9.8 * u - 0.1 - 2.85 * depth + drift)
          - 0.051 * cos(6.6 * u + 2.8 * depth + lift);
      ctx.moveTo(x + 1, y * height);
      ctx.arc(x, y * height, 1, 0, 2 * PI);
    }
    ctx.fill();
  }
}

export default function DotWave() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame;
    let last = 0;

    function animate(time) {
      if (time - last >= 32) {
        drawWave(ctx, canvas.clientWidth, canvas.clientHeight, time);
        last = time;
      }
      frame = requestAnimationFrame(animate);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (reduced.matches) drawWave(ctx, canvas.clientWidth, canvas.clientHeight, 0);
      else frame = requestAnimationFrame(animate);
    }

    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      update();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    visibility.observe(canvas);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, []);

  return <canvas className="dot-wave" ref={ref} aria-hidden="true" />;
}

"use client";

import { useEffect, useRef } from "react";

const rippleDuration = 1100;

function updateRipples(ripples, cursor, time) {
  while (ripples.length && time - ripples[0].time >= rippleDuration) ripples.shift();

  // A resting pointer pulses slowly. A moving one leaves a speed-sensitive wake.
  if (cursor) {
    const previous = ripples.at(-1);
    if (!previous) {
      ripples.push({ x: cursor.x, y: cursor.y, time, power: 0.8 });
    } else {
      const elapsed = time - previous.time;
      const distance = Math.hypot(cursor.x - previous.x, cursor.y - previous.y);
      if (distance > 42 && elapsed >= 75) {
        ripples.push({ x: cursor.x, y: cursor.y, time, power: Math.min(1, distance / elapsed) });
      }
    }
  }

  for (const ripple of ripples) {
    const age = (time - ripple.time) / rippleDuration;
    ripple.radius = 420 * age;
    ripple.energy = ripple.power * 7 * age * (1 - age) ** 3;
  }
}

function drawWave(ctx, width, height, time, offsetX = 0, offsetY = 0, cursor, ripples = []) {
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
    // Extend the grid beyond both edges so the cursor can pull dots into view.
    const shiftX = offsetX * depth;
    const start = (width / 2 + shiftX) % gap - 5 * gap;
    ctx.globalAlpha = 0.78 * sin(PI * depth) ** 0.7;
    ctx.beginPath();
    for (let x = start; x < width + 40; x += gap) {
      const u = (x - shiftX) / width;
      // On narrow screens the wave wraps around the centered phone.
      const y = stacked
        ? 0.65 + 0.26 * depth - 0.115 * u
          + 0.075 * sin(8 * u - 1.1 - 2 * depth + drift)
          - 0.04 * cos(5.1 * u + 3 * depth + lift)
        : 0.71 + 0.3 * depth - 0.26 * u
          + clearance * (1 - depth) * (1 - u)
          + 0.096 * sin(9.8 * u - 0.1 - 2.85 * depth + drift)
          - 0.051 * cos(6.6 * u + 2.8 * depth + lift);
      const baseY = y * height + offsetY * depth;
      let px = x, py = baseY;
      let radius = 1;
      if (cursor?.strength) {
        const dx = x - cursor.x, dy = baseY - cursor.y;
        const pressure = cursor.strength * Math.max(0, 1 - (dx * dx + dy * dy) / 160 ** 2) ** 3;
        px += (0.45 * dx - 0.64 * dy) * pressure;
        py += (0.45 * dy + 0.64 * dx) * pressure;
        radius += 1.1 * pressure;
      }
      // Draw the crest by bringing adjacent dots together on either side of it.
      for (const ripple of ripples) {
        const dx = x - ripple.x, dy = baseY - ripple.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const edge = (distance - ripple.radius) / 62;
        if (Math.abs(edge) >= 1) continue;
        const strength = ripple.energy * (1 - edge * edge) ** 2;
        const bend = -edge * strength * 20 / Math.max(distance, 50);
        px += dx * bend;
        py += dy * bend - 8 * strength;
        radius += 0.5 * strength;
      }
      radius = Math.min(radius, 2.2);
      ctx.moveTo(px + radius, py);
      ctx.arc(px, py, radius, 0, 2 * PI);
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

    const hero = canvas.parentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = { x: 0, y: 0, strength: 0 };
    const ripples = [];
    let mouse = null;
    let offsetX = 0, offsetY = 0;
    let visible = false;
    let frame;
    let last = 0;

    function track(event) {
      if (event.pointerType !== "mouse" || reduced.matches) return;
      mouse = { x: event.clientX, y: event.clientY };
    }

    function center() {
      mouse = null;
    }

    function animate(time) {
      const dt = time - last;
      if (dt >= (mouse || ripples.length ? 16 : 32)) {
        const { left, top, width, height } = canvas.getBoundingClientRect();
        if (mouse) {
          const follow = cursor.strength ? 1 - Math.exp(-dt / 38) : 1;
          cursor.x += (mouse.x - left - cursor.x) * follow;
          cursor.y += (mouse.y - top - cursor.y) * follow;
        }
        cursor.strength += ((mouse ? 1 : 0) - cursor.strength) * (1 - Math.exp(-dt / 85));
        if (!mouse && cursor.strength < 0.01) cursor.strength = 0;

        const targetX = mouse ? (cursor.x / width - 0.5) * 20 : 0;
        const targetY = mouse ? (cursor.y / height - 0.5) * 12 : 0;
        const ease = 1 - Math.exp(-dt / 220);
        offsetX += (targetX - offsetX) * ease;
        offsetY += (targetY - offsetY) * ease;

        updateRipples(ripples, mouse && cursor, time);
        drawWave(ctx, width, height, time, offsetX, offsetY, cursor, ripples);
        last = time;
      }
      frame = requestAnimationFrame(animate);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) {
        frame = requestAnimationFrame(animate);
      } else {
        center();
        cursor.strength = 0;
        ripples.length = 0;
        offsetX = offsetY = 0;
        if (visible) drawWave(ctx, canvas.clientWidth, canvas.clientHeight, 0);
      }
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
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerleave", center);
    window.addEventListener("blur", center);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", center);
      window.removeEventListener("blur", center);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return <canvas className="dot-wave" ref={ref} aria-hidden="true" />;
}

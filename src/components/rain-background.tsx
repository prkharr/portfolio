"use client";

import { useEffect, useRef } from "react";

interface RainDrop {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
  width: number;
}

interface WindowDrop {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
  trail: { x: number; y: number }[];
}

export function RainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Background rain streaks (outside/distant rain)
    const streaks: RainDrop[] = Array.from({ length: 220 }, () => ({
      x: Math.random() * (canvas.width + 200) - 100,
      y: Math.random() * canvas.height,
      speed: Math.random() * 14 + 7,
      length: Math.random() * 28 + 8,
      opacity: Math.random() * 0.28 + 0.04,
      width: Math.random() < 0.08 ? 1.2 : 0.6,
    }));

    // Foreground "window drops" – larger, slower, with trails
    const windowDrops: WindowDrop[] = Array.from({ length: 18 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 1.2 + 0.3,
      opacity: Math.random() * 0.5 + 0.15,
      wobble: 0,
      wobbleSpeed: (Math.random() - 0.5) * 0.04,
      trail: [],
    }));

    const RAIN_ANGLE = 0.12; // slight right lean
    const sinA = Math.sin(RAIN_ANGLE);
    const cosA = Math.cos(RAIN_ANGLE);

    let animId: number;
    let frame = 0;

    const draw = () => {
      frame++;

      // Dark semi-transparent fill for motion blur / streak effect
      ctx.fillStyle = "rgba(6, 10, 22, 0.28)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw distant rain streaks
      streaks.forEach((drop) => {
        const dx = sinA * drop.length;
        const dy = cosA * drop.length;

        const grad = ctx.createLinearGradient(drop.x, drop.y, drop.x + dx, drop.y + dy);
        grad.addColorStop(0, `rgba(140, 190, 255, 0)`);
        grad.addColorStop(0.5, `rgba(140, 190, 255, ${drop.opacity})`);
        grad.addColorStop(1, `rgba(140, 190, 255, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = drop.width;
        ctx.lineCap = "round";
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + dx, drop.y + dy);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x += drop.speed * sinA;

        if (drop.y - drop.length > canvas.height || drop.x > canvas.width + 50) {
          drop.y = -drop.length;
          drop.x = Math.random() * (canvas.width + 150) - 75;
          drop.speed = Math.random() * 14 + 7;
          drop.opacity = Math.random() * 0.28 + 0.04;
          drop.length = Math.random() * 28 + 8;
        }
      });

      // Draw window drops (foreground, blob-like with trails)
      windowDrops.forEach((drop) => {
        // Trail
        drop.trail.push({ x: drop.x, y: drop.y });
        if (drop.trail.length > 18) drop.trail.shift();

        if (drop.trail.length > 2) {
          ctx.beginPath();
          const trailGrad = ctx.createLinearGradient(
            drop.trail[0].x, drop.trail[0].y,
            drop.trail[drop.trail.length - 1].x, drop.trail[drop.trail.length - 1].y
          );
          trailGrad.addColorStop(0, "rgba(160, 210, 255, 0)");
          trailGrad.addColorStop(1, `rgba(160, 210, 255, ${drop.opacity * 0.4})`);
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = drop.size * 0.45;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.moveTo(drop.trail[0].x, drop.trail[0].y);
          for (let i = 1; i < drop.trail.length; i++) {
            ctx.lineTo(drop.trail[i].x, drop.trail[i].y);
          }
          ctx.stroke();
        }

        // Drop blob
        const blobGrad = ctx.createRadialGradient(
          drop.x - drop.size * 0.2, drop.y - drop.size * 0.2, 0,
          drop.x, drop.y, drop.size
        );
        blobGrad.addColorStop(0, `rgba(220, 240, 255, ${drop.opacity * 0.9})`);
        blobGrad.addColorStop(0.5, `rgba(160, 210, 255, ${drop.opacity * 0.6})`);
        blobGrad.addColorStop(1, `rgba(100, 170, 255, 0)`);

        ctx.beginPath();
        ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2);
        ctx.fillStyle = blobGrad;
        ctx.fill();

        // Rim highlight
        ctx.beginPath();
        ctx.arc(drop.x - drop.size * 0.25, drop.y - drop.size * 0.25, drop.size * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${drop.opacity * 0.35})`;
        ctx.fill();

        // Movement with wobble
        drop.wobble += drop.wobbleSpeed;
        drop.x += Math.sin(drop.wobble + frame * 0.02) * 0.4;
        drop.y += drop.speed;

        if (drop.y > canvas.height + 20) {
          drop.y = -drop.size;
          drop.x = Math.random() * canvas.width;
          drop.speed = Math.random() * 1.2 + 0.3;
          drop.size = Math.random() * 4 + 2;
          drop.opacity = Math.random() * 0.5 + 0.15;
          drop.trail = [];
        }
      });

      animId = requestAnimationFrame(draw);
    };

    // Initial fill
    ctx.fillStyle = "rgb(6, 10, 22)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0"
      style={{ zIndex: 0, display: "block" }}
    />
  );
}

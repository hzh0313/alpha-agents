"use client";

import { useEffect, useRef, useCallback } from "react";
import { useTheme } from "next-themes";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  radius: number;
  color: string;
  alpha: number;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -999, y: -999, clicked: false, clickX: 0, clickY: 0, clickRadius: 0 });
  const animRef = useRef(0);
  const { theme } = useTheme();

  const initParticles = useCallback((w: number, h: number) => {
    const count = Math.min(100, Math.floor((w * h) / 8000));
    const isDark = theme === "dark";
    const colors = isDark
      ? ["rgba(59,130,246,0.8)", "rgba(96,165,250,0.6)", "rgba(245,158,11,0.7)"]
      : ["rgba(26,58,107,0.6)", "rgba(45,90,142,0.5)", "rgba(245,158,11,0.5)"];
    const arr: Particle[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: 1.5 + Math.random() * 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.3 + Math.random() * 0.5,
      });
    }
    particlesRef.current = arr;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      initParticles(w, h);
    };
    resize();

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const onClick = (e: MouseEvent) => {
      mouseRef.current.clicked = true;
      mouseRef.current.clickX = e.clientX;
      mouseRef.current.clickY = e.clientY;
      mouseRef.current.clickRadius = 0;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("click", onClick);

    let visible = true;
    const onVis = () => { visible = document.visibilityState === "visible"; };
    document.addEventListener("visibilitychange", onVis);

    const CONNECT_DIST = 120;
    const MOUSE_DIST = 150;

    const animate = () => {
      if (!visible) { animRef.current = requestAnimationFrame(animate); return; }

      ctx.clearRect(0, 0, w, h);
      const { x: mx, y: my, clicked, clickX, clickY } = mouseRef.current;
      let clickRadius = mouseRef.current.clickRadius;

      // Click ripple
      if (clicked) {
        clickRadius += 3;
        mouseRef.current.clickRadius = clickRadius;
        if (clickRadius > 200) mouseRef.current.clicked = false;
        ctx.beginPath();
        ctx.arc(clickX, clickY, clickRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245,158,11,${Math.max(0, 0.4 - clickRadius / 500)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      const particles = particlesRef.current;

      // Update & draw particles
      for (const p of particles) {
        // Mouse interaction — gentle attraction
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_DIST && dist > 0) {
          const force = (MOUSE_DIST - dist) / MOUSE_DIST * 0.02;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        // Click ripple push
        if (clicked) {
          const rdx = p.x - clickX;
          const rdy = p.y - clickY;
          const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
          if (rdist < clickRadius && rdist > 0) {
            const force = (clickRadius - rdist) / clickRadius * 1.2;
            p.vx += (rdx / rdist) * force;
            p.vy += (rdy / rdist) * force;
          }
        }

        // Move
        p.x += p.vx;
        p.y += p.vy;
        // Damping
        p.vx *= 0.995;
        p.vy *= 0.995;
        // Bounce edges
        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > w) { p.x = w; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > h) { p.y = h; p.vy *= -1; }

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${p.alpha})`);
        ctx.fill();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.color.replace(/[\d.]+\)$/, `${Math.round((1 - dist / CONNECT_DIST) * a.alpha * 40) / 100})`);
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVis);
      cancelAnimationFrame(animRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    />
  );
}

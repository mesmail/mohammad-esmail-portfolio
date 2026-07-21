import { useEffect, useRef } from 'react';
import { useTheme } from '@/lib/ThemeContext';

/**
 * Animated "federated network" canvas — a central aggregator node connected
 * to distributed edge nodes, with light pulses travelling along the links.
 * Subtle and low-opacity so foreground text stays readable. Colors are read
 * from the active theme's CSS variables, and it stays subtle on light themes.
 * Respects prefers-reduced-motion (renders a static frame, no loop).
 */
export default function FederatedNetwork() {
  const canvasRef = useRef(null);
  const { theme, isLight } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Read theme colors from CSS variables (channel triplets: "r g b").
    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue('--accent-rgb').trim() || '94 234 212';
    const accent2 = css.getPropertyValue('--accent2-rgb').trim() || '76 125 240';
    const muted = css.getPropertyValue('--muted-rgb').trim() || '126 140 160';
    const rgba = (triplet, a) => `rgb(${triplet.replace(/\s+/g, ' ')} / ${a})`;

    // Light themes: darker, lower-opacity lines so the animation stays readable.
    const linkA = isLight ? 0.14 : 0.07;
    const ringLinkA = isLight ? 0.09 : 0.045;
    const nodeA = isLight ? 0.55 : 0.4;
    const pulseGlow = isLight ? 4 : 8;

    let width = 0, height = 0, cx = 0, cy = 0;
    let nodes = [];
    let pulses = [];
    let mouse = { x: -9999, y: -9999 };
    let rafId = 0;
    let pulseTimer = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function initNodes() {
      nodes = [];
      nodes.push({ x: cx, y: cy, baseX: cx, baseY: cy, isCenter: true, r: 5 });
      const count = Math.min(30, Math.max(14, Math.floor(width / 48)));
      const baseR = Math.min(width, height) * 0.3;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const radius = baseR + (Math.random() - 0.5) * baseR * 0.5;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        nodes.push({ x, y, baseX: x, baseY: y, isCenter: false, r: 1.6 + Math.random() * 1.4 });
      }
    }

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.offsetWidth;
      height = parent.offsetHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = width / 2;
      cy = height / 2;
      initNodes();
      draw();
    }

    function spawnPulse() {
      if (nodes.length < 2) return;
      const target = 1 + Math.floor(Math.random() * (nodes.length - 1));
      pulses.push({
        to: target,
        progress: 0,
        speed: 0.005 + Math.random() * 0.007,
        reverse: Math.random() > 0.5,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        for (let i = 1; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = mouse.x - n.baseX;
          const dy = mouse.y - n.baseY;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const influence = Math.max(0, 1 - dist / 220) * 14;
          n.x = n.baseX + (dx / dist) * influence;
          n.y = n.baseY + (dy / dist) * influence;
        }
      }

      const center = nodes[0];
      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = rgba(accent, linkA);
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i];
        const next = nodes[(i % (nodes.length - 1)) + 1];
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = rgba(accent2, ringLinkA);
        ctx.stroke();
      }

      pulses = pulses.filter((p) => p.progress < 1);
      for (const p of pulses) {
        p.progress += p.speed;
        const a = p.reverse ? nodes[p.to] : center;
        const b = p.reverse ? center : nodes[p.to];
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = rgba(accent, 0.9);
        ctx.shadowBlur = pulseGlow;
        ctx.shadowColor = rgba(accent, 0.7);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        if (n.isCenter) {
          ctx.fillStyle = rgba(accent, 0.55);
          ctx.shadowBlur = isLight ? 12 : 22;
          ctx.shadowColor = rgba(accent, 0.6);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 7, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(accent, 0.16);
          ctx.stroke();
        } else {
          ctx.fillStyle = rgba(muted, nodeA);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        pulseTimer++;
        if (pulseTimer > 16 && pulses.length < 7) {
          pulseTimer = 0;
          spawnPulse();
        }
        rafId = requestAnimationFrame(draw);
      }
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function onMouseLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    const parent = canvas.parentElement;
    parent && parent.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      parent && parent.removeEventListener('mouseleave', onMouseLeave);
    };
    // Re-init when the theme changes so colors track the active palette.
  }, [theme, isLight]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    />
  );
}

'use client';

import { useEffect, useRef } from 'react';
import type { Fx } from './scenes';

type P = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; c: string; life: number; kind: 'fall' | 'rise' | 'spark' };

const COLORS: Record<Exclude<Fx, 'none'>, string[]> = {
  gold: ['#ffe9a8', '#e6b84f', '#fff6c4'],
  petals: ['#d4243f', '#f06a86', '#ffc2cf', '#b3122b'],
  marigold: ['#f39a1e', '#f7c531', '#ffb347'],
  confetti: ['#ff7ad1', '#ffe08a', '#7ad7ff', '#f39a1e', '#9be37a'],
  rice: ['#fffaf0', '#f6ecd2'],
  fireworks: ['#ffe08a', '#ff7ad1', '#7ad7ff', '#ff9a4a', '#fff'],
};

/** Decorative canvas. pointer-events are disabled in CSS so it can never block a tap. */
export default function Particles({ fx, paused }: { fx: Fx; paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || fx === 'none') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const low = (navigator.hardwareConcurrency || 8) <= 4;
    const count = reduce ? 8 : low ? 16 : 30;
    const dpr = Math.min(window.devicePixelRatio || 1, low ? 1.5 : 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const pal = COLORS[fx];
    const pick = () => pal[Math.floor(Math.random() * pal.length)];
    const rising = fx === 'gold' || fx === 'fireworks';
    const make = (anywhere: boolean): P => {
      if (rising) {
        return { x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10, vx: (Math.random() - 0.5) * 8, vy: -(8 + Math.random() * 22), r: 0.8 + Math.random() * 1.8, rot: Math.random() * 6, vr: 1 + Math.random() * 2, c: pick(), life: 1, kind: 'rise' };
      }
      const fast = fx === 'confetti' || fx === 'rice';
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : -12, vx: (Math.random() - 0.5) * 26, vy: (fast ? 90 : 36) + Math.random() * (fast ? 80 : 44), r: fx === 'rice' ? 2.2 : 4 + Math.random() * 4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 3, c: pick(), life: 1, kind: 'fall' };
    };
    let parts: P[] = Array.from({ length: count }, () => make(true));
    let sparks: P[] = [];
    let nextBurst = 0.6;

    let raf = 0;
    let last = performance.now();
    let t = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (pausedRef.current) return;
      t += dt;
      ctx.clearRect(0, 0, w, h);

      for (const p of parts) {
        p.x += (p.vx + Math.sin(t * 1.3 + p.rot) * 12) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 14 || p.y < -14 || p.x < -20 || p.x > w + 20) Object.assign(p, make(false));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.c;
        if (p.kind === 'rise') {
          ctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(t * p.vr + p.rot));
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.rotate(p.rot);
          ctx.globalAlpha = 0.9;
          ctx.beginPath();
          if (fx === 'confetti') ctx.rect(-p.r, -p.r * 0.4, p.r * 2, p.r * 0.8 * Math.abs(Math.cos(p.rot * 2)) + 1);
          else if (fx === 'rice') ctx.ellipse(0, 0, p.r, p.r * 0.45, 0, 0, Math.PI * 2);
          else ctx.ellipse(0, 0, p.r, p.r * 0.55 * (0.5 + 0.5 * Math.abs(Math.cos(p.rot))) + 1, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (fx === 'fireworks' && !reduce) {
        nextBurst -= dt;
        if (nextBurst <= 0) {
          nextBurst = 0.9 + Math.random() * 1.1;
          const bx = w * (0.15 + Math.random() * 0.7);
          const by = h * (0.08 + Math.random() * 0.22);
          const c = pick();
          const n = low ? 18 : 30;
          for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const sp = 50 + Math.random() * 70;
            sparks.push({ x: bx, y: by, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 1.6, rot: 0, vr: 0, c, life: 1, kind: 'spark' });
          }
        }
        sparks = sparks.filter((s) => s.life > 0);
        for (const s of sparks) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vy += 46 * dt;
          s.vx *= 0.985;
          s.life -= dt * 0.75;
          ctx.globalAlpha = Math.max(s.life, 0);
          ctx.fillStyle = s.c;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      parts = [];
      sparks = [];
    };
  }, [fx]);

  if (fx === 'none') return null;
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}

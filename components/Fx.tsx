"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const fine = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

type Spark = { x: number; y: number; vx: number; vy: number; r: number; hue: number; life: number; age: number };

/**
 * Custom cursor (mouse devices only): a dot, a rainbow ring and a soft colour glow that ease after the pointer,
 * plus a spray of multicolour sparks that spread out around it as it moves.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!fine()) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const sparks: Spark[] = [];
    let x = 0, y = 0, px = 0, py = 0, hx = 0, hy = 0, raf = 0, hue = 0, last = performance.now(), seen = false;
    let dpr = 1;

    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();

    const spawn = (dist: number) => {
      if (reduced) return;
      const n = Math.min(8, 2 + Math.floor(dist / 8));
      for (let i = 0; i < n; i++) {
        if (sparks.length > 220) sparks.shift();
        const ang = Math.random() * Math.PI * 2;
        const speed = 30 + Math.random() * 130;
        hue = (hue + 7) % 360;
        sparks.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(ang) * speed - (x - px) * 2,
          vy: Math.sin(ang) * speed - (y - py) * 2,
          r: 3 + Math.random() * 5.5,
          hue: hue + Math.random() * 40,
          life: 0.55 + Math.random() * 0.7,
          age: 0,
        });
      }
    };

    const move = (e: MouseEvent) => {
      px = x; py = y;
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; hx = x; hy = y; px = x; py = y; }
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const hot = (e.target as HTMLElement | null)?.closest("a, button");
      halo.current?.classList.toggle("is-hot", !!hot);
      dot.current?.classList.add("is-on");
      halo.current?.classList.add("is-on");
      spawn(Math.hypot(x - px, y - py));
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      hx += (x - hx) * 0.14; hy += (y - hy) * 0.14;
      if (halo.current) halo.current.style.transform = `translate(${hx}px, ${hy}px)`;

      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      if (sparks.length) {
        // Bright additive glow on dark themes; plain painting on the light theme so colours stay visible.
        ctx.globalCompositeOperation = document.documentElement.dataset.theme === "white" ? "source-over" : "lighter";
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.age += dt;
          if (s.age >= s.life) { sparks.splice(i, 1); continue; }
          const t = s.age / s.life;
          const drag = Math.exp(-dt * 2.2);
          s.vx *= drag; s.vy *= drag;
          s.x += s.vx * dt; s.y += s.vy * dt;
          const a = (1 - t) ** 1.6;
          const r = s.r * (1 - t * 0.55);
          ctx.fillStyle = `hsla(${s.hue}, 95%, 62%, ${(a * 0.3).toFixed(3)})`;
          ctx.beginPath(); ctx.arc(s.x, s.y, r * 2.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `hsla(${s.hue}, 98%, 66%, ${(a * 0.95).toFixed(3)})`;
          ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.fill();
        }
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("resize", fit);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("resize", fit);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={cv} className="cursor-trail" aria-hidden="true" />
      <div ref={halo} className="cursor-halo" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

/** Thin gradient bar showing scroll progress. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(h > 0 ? window.scrollY / h : 0));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div ref={bar} className="progress" aria-hidden="true" />;
}

/** Fades/slides children in when they scroll into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([en]) => { if (en.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ ["--rd" as string]: `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Cycles through words with a flip animation. */
export function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="rot" aria-live="off">
      <span key={i} className="grad rot-word">{words[i]}</span>
      <span className="sr">{words[0]}</span>
    </span>
  );
}

/** Counts up to a number when visible. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { User } from "lucide-react";
import { Reveal } from "@/components/Fx";
import { testimonials } from "@/lib/data";

// Three tilted orbits (radii as a share of the stage's half width). Avatars circle on them; the quote card sits in the middle.
const ORBITS = [
  { rx: 0.34, ry: 0.17 },
  { rx: 0.46, ry: 0.23 },
  { rx: 0.58, ry: 0.29 },
];
const TILT = (-6 * Math.PI) / 180;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);
  const hovering = useRef(false);
  const n = testimonials.length;
  const anySample = testimonials.some((t) => t.sample);

  // Avatars drift around their orbits; those at the back sit behind the card and look smaller.
  useEffect(() => {
    const el = stage.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t0 = performance.now();
    let spin = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "80px" });
    io.observe(el);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      if (visible) {
        if (!reduced) spin += dt * (hovering.current ? 0.08 : 0.22);
        const w = el.clientWidth;
        const half = w / 2;
        dots.current.forEach((d, i) => {
          if (!d) return;
          const o = ORBITS[i % ORBITS.length];
          const dir = i % 2 ? -1 : 1;
          const a = (i / n) * Math.PI * 2 + spin * dir * (1 - (i % 3) * 0.18);
          const x0 = Math.cos(a) * o.rx * w;
          const y0 = Math.sin(a) * o.ry * w;
          const x = x0 * Math.cos(TILT) - y0 * Math.sin(TILT);
          const y = x0 * Math.sin(TILT) + y0 * Math.cos(TILT);
          const depth = (Math.sin(a) + 1) / 2; // 0 at the back, 1 at the front
          const s = (0.78 + depth * 0.3) * (i === active ? 1.25 : 1);
          d.style.transform = `translate(${(half + x).toFixed(1)}px, ${(el.clientHeight / 2 + y).toFixed(1)}px) translate(-50%, -50%) scale(${s.toFixed(3)})`;
          d.style.zIndex = depth > 0.5 ? "3" : "1";
        });
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [n, active]);

  // Moves to the next voice every few seconds unless the visitor is looking at one.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 4200);
    return () => clearInterval(id);
  }, [paused, n]);

  const cur = testimonials[active];

  return (
    <section className="tst" id="testimonials" aria-labelledby="tst-title">
      <Reveal>
        <p className="tst-eyebrow">[ • Testimonials • ]</p>
        <h2 id="tst-title" className="tst-title">What clients say.</h2>
        {anySample && <p className="tst-note">Sample voices for now. Real client feedback will replace them.</p>}
      </Reveal>

      <div
        className="tst-stage"
        ref={stage}
        onPointerEnter={() => { hovering.current = true; setPaused(true); }}
        onPointerLeave={() => { hovering.current = false; setPaused(false); }}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {ORBITS.map((o, i) => (
          <span
            key={i}
            className="tst-orbit"
            aria-hidden="true"
            style={{ width: `${o.rx * 200}%`, aspectRatio: `${o.rx} / ${o.ry}` }}
          />
        ))}

        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            ref={(el) => { dots.current[i] = el; }}
            className="tst-dot"
            data-on={i === active}
            style={{ background: `linear-gradient(145deg, hsl(${t.hue} 80% 62%), hsl(${t.hue} 75% 42%))` }}
            aria-label={`Show feedback from ${t.name}`}
            aria-pressed={i === active}
            onPointerEnter={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <User size={14} aria-hidden="true" />
          </button>
        ))}

        <figure className="tst-card" aria-live="polite">
          <blockquote key={active} className="tst-quote">{cur.quote}</blockquote>
          <figcaption className="tst-who">
            <span className="tst-av" style={{ background: `linear-gradient(145deg, hsl(${cur.hue} 80% 62%), hsl(${cur.hue} 75% 42%))` }} aria-hidden="true">
              <User size={13} />
            </span>
            <span>{cur.name}<small>{cur.role}{cur.sample ? " · sample" : ""}</small></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

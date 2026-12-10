"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/Fx";
import { projects } from "@/lib/data";

// What I can do for a client. Timeframes are rough estimates: edit them to match your own.
const services = [
  {
    title: "UI & Website Design",
    time: "1 to 2 weeks",
    tools: ["UI design", "Animation", "Responsive"],
    text: "Clean, bold layouts that fit your brand and work on every screen, from the first sketch to the finished page.",
  },
  {
    title: "Next.js Development",
    time: "2 to 4 weeks",
    tools: ["Next.js", "React", "SEO"],
    text: "Fast, accessible sites and web apps that load in a blink and are easy for search engines to understand.",
  },
  {
    title: "Online Store & Payments",
    time: "2 to 5 weeks",
    tools: ["Razorpay", "Cloudinary", "Shipmozo"],
    text: "A store that takes secure payments, serves sharp product images and books shipping automatically.",
  },
  {
    title: "Backend & APIs",
    time: "2 to 4 weeks",
    tools: ["Node.js", "Express", "AWS"],
    text: "Reliable servers behind your site: orders, logins, webhooks and data, deployed on cloud infrastructure.",
  },
  {
    title: "Launch & Care",
    time: "1 week, then ongoing",
    tools: ["Git", "Hosting", "Support"],
    text: "I take your site live on your own domain, then stay around for small fixes and improvements.",
  },
];

export default function ClientStory() {
  const [open, setOpen] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  // The preview card eases after the pointer while it is over the list.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      const dx = target.current.x - pos.current.x;
      card.current?.style.setProperty("--x", `${pos.current.x}px`);
      card.current?.style.setProperty("--y", `${pos.current.y}px`);
      card.current?.style.setProperty("--tilt", `${Math.max(-12, Math.min(12, dx * 0.08)) - 6}deg`);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const b = list.current!.getBoundingClientRect();
    target.current = { x: e.clientX - b.left, y: e.clientY - b.top };
    if (hover === null) pos.current = { ...target.current };
  };

  const shot = hover === null ? null : projects[hover % projects.length];

  return (
    <section className="clients" id="clients" aria-labelledby="clients-title">
      <Reveal>
        <p className="clients-eyebrow">{"// For clients"}</p>
        <h2 id="clients-title" className="clients-title">Built around your business.</h2>
      </Reveal>

      <div className="clients-list" ref={list} onPointerMove={move} onPointerLeave={() => setHover(null)}>
        <div
          ref={card}
          className="clients-preview"
          data-on={shot !== null}
          aria-hidden="true"
          style={shot ? { backgroundImage: `url(${shot.image})` } : undefined}
        />
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="clients-row" data-open={isOpen} onPointerEnter={() => setHover(i)}>
                <h3>
                  <button
                    type="button"
                    className="clients-head"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{i + 1}. {s.title}</span>
                    <span className="clients-toggle" aria-hidden="true">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
                  </button>
                </h3>
                <div className="clients-body" id={`svc-${i}`} role="region" aria-label={s.title}>
                  <div>
                    <p className="clients-time">{s.time}</p>
                    <p className="clients-tools">
                      {s.tools.map((t, k) => (
                        <span key={t}>{k > 0 && <i aria-hidden="true">✦</i>}{t}</span>
                      ))}
                    </p>
                    <p className="clients-text">{s.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <Link href="/contact" className="clients-cta">
          Start your project
          <span aria-hidden="true"><ArrowRight size={16} /></span>
        </Link>
      </Reveal>
    </section>
  );
}

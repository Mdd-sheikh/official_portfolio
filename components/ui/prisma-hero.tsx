"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block relative"
            style={{ marginRight: isLast ? 0 : "0.25em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`} style={style}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${w.className ?? ""}`}
          style={{ marginRight: "0.25em" }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

/* ---------------- Hero ---------------- */
interface NavItem {
  label: string;
  href: string;
}

interface PrismaHeroProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  navItems?: NavItem[];
  videoSrc?: string;
}

const defaultNav: NavItem[] = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Work", href: "#projects-deal" },
];

const PrismaHero = ({
  title = "Prisma",
  description = "Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.",
  ctaLabel = "Join the lab",
  ctaHref = "#",
  navItems = defaultNav,
  videoSrc = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4",
}: PrismaHeroProps) => {
  return (
    <section id="top" className="h-screen w-full bg-[var(--bg)] p-0 sm:p-3">
      <div className="relative h-full w-full overflow-hidden rounded-none sm:rounded-2xl md:rounded-[2rem]">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
        />

        {/* Noise overlay */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        {/* Navbar */}
        <nav aria-label="Sections" className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
          <div className="flex items-center gap-1 rounded-b-3xl bg-black px-3 pb-3 pt-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.1)] sm:gap-2 sm:px-5 md:rounded-b-[2rem] md:px-7 md:pb-4 md:pt-4">
            {/* Page links: desktop only. On phones the Menu button opens the full-screen menu instead. */}
            {navItems.map((item) => {
              const cls = "hidden rounded-full px-3.5 py-1.5 text-sm text-[#ffffff]/70 no-underline transition-colors hover:bg-white/10 hover:text-[#ffffff] md:inline-flex md:px-5 md:py-2 md:text-[15px]";
              // In-page anchors (#skills) use a plain <a>; page links use next/link.
              return item.href.startsWith("#") ? (
                <a key={item.label} href={item.href} className={cls}>{item.label}</a>
              ) : (
                <Link key={item.label} href={item.href} className={cls}>{item.label}</Link>
              );
            })}
            {/* Phones only: opens the menu overlay (hash #open). */}
            <a
              href="#open"
              aria-haspopup="dialog"
              className="rounded-full px-4 py-2 text-sm text-[#ffffff] no-underline ring-0 transition-colors hover:bg-white/10 md:hidden"
              style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.3)" }}
            >
              Menu
            </a>
            {/* Contact opens the contact drawer (any link to /contact does). */}
            <Link
              href="/contact"
              className="ml-1 rounded-full bg-[#ffffff] px-4 py-2 text-sm font-medium text-black no-underline transition-transform hover:scale-105 md:px-6 md:text-[15px]"
            >
              Contact
            </Link>
          </div>
        </nav>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-2 sm:px-6 md:px-10">
          <div className="grid grid-cols-12 items-end gap-4">
            <div className="col-span-12 lg:col-span-8">
              <h1
                id="hero-title"
                className="font-medium leading-[0.85] tracking-[-0.07em] text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[16vw] xl:text-[15vw] 2xl:text-[16vw]"
                style={{ color: "#ffffff" }}
              >
                <WordsPullUp text={title} showAsterisk />
              </h1>
            </div>

            <div className="col-span-12 flex flex-col gap-5 pb-6 lg:col-span-4 lg:pb-10">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs text-primary/70 sm:text-sm md:text-base"
                style={{ lineHeight: 1.2 }}
              >
                {description}
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="self-start"
              >
                <Link
                  href={ctaHref}
                  className="group inline-flex items-center gap-2 no-underline rounded-full bg-primary py-1 pl-5 pr-1 text-sm font-medium text-black transition-all hover:gap-3 sm:text-base"
                >
                  {ctaLabel}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
                    <ArrowRight className="h-4 w-4" style={{ color: "#ffffff" }} />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero };

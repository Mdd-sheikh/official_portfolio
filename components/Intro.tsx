"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

type Phase = "crash" | "boot" | "leave" | "done";

const CRASH = [
  ":(",
  "A problem has been detected and",
  `${profile.name}'s portfolio was shut down.`,
  "",
  "ERROR  PORTFOLIO_NOT_LOADED",
  "STOP   0x000000AD (WEBSITE_ASLEEP)",
  "",
  "> scroll to reboot",
];

const BOOT = [
  "Rebooting...",
  "Loading skills ........ OK",
  "Loading projects ...... OK",
  "Loading good ideas .... OK",
  `Welcome. I'm ${profile.name}.`,
];

/**
 * Entry screen: a computer that has crashed. Scrolling (wheel, swipe, arrow/space/enter keys, or the Reboot button)
 * reboots it, then the view zooms into the screen and the home page opens.
 */
export default function Intro() {
  const [phase, setPhase] = useState<Phase>("crash");
  const [chars, setChars] = useState(0);
  const [bootLines, setBootLines] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const crashText = CRASH.join("\n");

  const reboot = useCallback(() => setPhase((p) => (p === "crash" ? "boot" : p)), []);

  // lock the page and keep it inert while the intro is showing
  useEffect(() => {
    if (phase === "done") return;
    const root = document.getElementById("page-root");
    root?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    return () => {
      root?.removeAttribute("inert");
      document.body.style.overflow = "";
    };
  }, [phase]);

  // the crash message types itself out
  useEffect(() => {
    if (phase !== "crash") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setChars(crashText.length); return; }
    const iv = setInterval(() => setChars((n) => Math.min(n + 2, crashText.length)), 28);
    return () => clearInterval(iv);
  }, [phase, crashText.length]);

  // any scroll gesture reboots it
  useEffect(() => {
    if (phase !== "crash") return;
    let acc = 0;
    let touchY: number | null = null;
    const onWheel = (e: WheelEvent) => {
      acc += Math.abs(e.deltaY);
      if (acc > 40) reboot();
    };
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY; };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY !== null && Math.abs(e.touches[0].clientY - touchY) > 24) reboot();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (["ArrowDown", "PageDown", " ", "Enter", "y", "Y"].includes(e.key)) {
        if (e.key === " " || e.key === "ArrowDown" || e.key === "PageDown") e.preventDefault();
        reboot();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    const f = setTimeout(() => btn.current?.focus({ preventScroll: true }), 400);
    return () => {
      clearTimeout(f);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, reboot]);

  // boot log, then zoom into the screen
  useEffect(() => {
    if (phase !== "boot") return;
    const iv = setInterval(() => setBootLines((n) => Math.min(n + 1, BOOT.length)), 300);
    return () => clearInterval(iv);
  }, [phase]);

  useEffect(() => {
    if (phase !== "boot" || bootLines < BOOT.length) return;
    const t = setTimeout(() => setPhase("leave"), 600);
    return () => clearTimeout(t);
  }, [phase, bootLines]);

  useEffect(() => {
    if (phase !== "leave") return;
    document.documentElement.dataset.ready = "1";
    const t = setTimeout(() => setPhase("done"), 1400);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className="intro" data-phase={phase} role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <h2 id="intro-title" className="sr">The computer has crashed. Scroll, or press the Reboot button, to open the portfolio.</h2>

      <div className="pc" aria-hidden="true">
        <div className="pc-bezel">
          <div className="pc-screen">
            <pre className="scr-text">
              {phase === "crash"
                ? crashText.slice(0, chars)
                : BOOT.slice(0, bootLines).join("\n")}
              <span className="scr-caret" />
            </pre>
            <i className="scr-bar scr-bar-1" />
            <i className="scr-bar scr-bar-2" />
            <i className="scr-bar scr-bar-3" />
            <i className="scr-scan" />
            <i className="scr-flash" />
          </div>
          <span className="pc-led" />
        </div>
        <div className="pc-neck" />
        <div className="pc-base" />
      </div>

      <div className="intro-hint">
        <span className="wheel" aria-hidden="true"><i /></span>
        <p>Scroll to reboot</p>
        <button ref={btn} type="button" className="intro-skip" onClick={reboot}>Reboot</button>
      </div>
    </div>
  );
}

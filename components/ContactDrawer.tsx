"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Mail, X } from "lucide-react";
import { profile } from "@/lib/data";

const topics = ["Website", "Online store", "Web app", "Something else"];

/**
 * A right-hand drawer made of three stacked layers that slide in one after another.
 * Any link to /contact opens it; the /contact page itself still exists for direct visits and search engines.
 */
export default function ContactDrawer() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    // Close the full-screen menu first if it is what the visitor clicked from.
    if (location.hash === "#open") {
      history.replaceState(null, "", location.pathname + location.search);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
    setOpen(true);
  }, []);
  const hide = useCallback(() => setOpen(false), []);

  // Any click on a link to /contact opens the drawer instead of navigating.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin && url.pathname === "/contact") {
        e.preventDefault();
        e.stopPropagation();
        show();
      }
    };
    const onEvent = () => show();
    document.addEventListener("click", onClick, true);
    window.addEventListener("open-contact", onEvent);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("open-contact", onEvent);
    };
  }, [show]);

  // Escape closes, scrolling behind is locked, focus moves in and back out.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeBtn.current?.focus(), 450);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
      lastFocus.current?.focus?.();
    };
  }, [open, hide]);

  const valid = name.trim().length > 1 && /^\S+@\S+\.\S+$/.test(from) && msg.trim().length > 9;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const body = `${msg}\n\n— ${name} (${from})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${topic} enquiry`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="cd" data-open={open} aria-hidden={!open}>
      <div className="cd-scrim" onClick={hide} />
      <div className="cd-layer cd-l1" aria-hidden="true" />
      <div className="cd-layer cd-l2" aria-hidden="true" />
      <aside className="cd-layer cd-l3" role="dialog" aria-modal="true" aria-label="Contact" inert={!open}>
        <div className="cd-scroll">
          <header className="cd-in cd-head">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s talk.</h2>
            </div>
            <button ref={closeBtn} type="button" className="cd-close" onClick={hide} aria-label="Close contact panel">
              <X size={18} />
            </button>
          </header>

          <p className="cd-in cd-lead">Tell me about your project. I usually reply within two business days.</p>

          <section className="cd-in cd-block" aria-label="Email">
            <h3>Email</h3>
            <a className="cd-mail" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              {profile.email}
            </a>
          </section>

          <section className="cd-in cd-block" aria-label="Elsewhere">
            <h3>Elsewhere</h3>
            <ul className="cd-social">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <form className="cd-in cd-form" onSubmit={submit} noValidate>
            <h3>Send a message</h3>
            <div className="cd-topics" role="group" aria-label="I need a">
              {topics.map((t) => (
                <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                  {t}
                </button>
              ))}
            </div>
            <label>
              Your name
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
            <label>
              Your email
              <input type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
            </label>
            <label>
              Tell me about it
              <textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} />
            </label>
            <button className="cd-send" type="submit" disabled={!valid}>
              Send
            </button>
            <p className="cd-hint" role="status">
              {sent
                ? "Your email app should open with the message ready to send."
                : valid
                  ? "Opens your email app with everything filled in."
                  : "Add your name, a valid email and a few words."}
            </p>
          </form>
        </div>
      </aside>
    </div>
  );
}

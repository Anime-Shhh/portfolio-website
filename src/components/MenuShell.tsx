"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import RansomTitle from "./RansomTitle";
import Figure from "./Figure";
import { useMotion } from "./useMotion";
import { profile } from "@/content";

export type SectionKey = "research" | "experience" | "projects" | "skills" | "contact";

const MENU: { key: SectionKey; label: string; hint: string }[] = [
  { key: "research", label: "Research", hint: "LLM agents · medical VLMs" },
  { key: "experience", label: "Experience", hint: "Concentrix · Verizon" },
  { key: "projects", label: "Projects", hint: "osu-gen · AnyManga · more" },
  { key: "skills", label: "Skills", hint: "Stack · education" },
  { key: "contact", label: "Contact", hint: "Say hello" },
];

const WIPE_MS = 560;
const SWAP_MS = 240;
// Phone intro (home -> section). The phone's screen shows the real section,
// laid out at full viewport size and seen through a phone-shaped window.
// Fly in + overshoot (0-34%), hold + screen flicker (34-52%), then the phone
// grows until the window is the viewport and the frame leaves the edges
// (52-92%). At the end the overlay is pixel-identical to the real page, so
// swapping it out is invisible.
const INTRO_MS = 1150;

function isKey(v: string): v is SectionKey {
  return MENU.some((m) => m.key === v);
}

const noop = () => () => {};
const today = () => {
  const d = new Date();
  return `${d.getMonth() + 1}/${d.getDate()} ${d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()}`;
};

function DateStamp() {
  const stamp = useSyncExternalStore(noop, today, () => "");
  if (!stamp) return <div className="datestamp" aria-hidden="true" />;
  const [md, day] = stamp.split(" ");
  return (
    <div className="datestamp" aria-hidden="true">
      <span className="ds-md">{md}</span>
      <span className="ds-day">{day}</span>
    </div>
  );
}

const BURST = Array.from({ length: 18 }).map((_, i) => {
  const a = (i / 18) * Math.PI * 2;
  const b = a + Math.PI / 18;
  const r = 90;
  return `0,0 ${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)} ${(Math.cos(b) * r).toFixed(2)},${(Math.sin(b) * r).toFixed(2)}`;
});

function Backdrop() {
  return (
    <div className="bg" aria-hidden="true">
      <svg className="burst" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice">
        {BURST.map((p) => (
          <polygon key={p} points={p} />
        ))}
      </svg>
      <div className="halftone" />
      <div className="shard shard-1" />
      <div className="shard shard-2" />
      <div className="shard shard-3" />
    </div>
  );
}

function MotionToggle({ reduced, onToggle }: { reduced: boolean; onToggle?: () => void }) {
  return (
    <button className="motion-toggle" onClick={onToggle} aria-pressed={!reduced} tabIndex={onToggle ? 0 : -1}>
      Motion <b>{reduced ? "Off" : "On"}</b>
    </button>
  );
}

function PanelView({
  active,
  panels,
  onBack,
  onTab,
  scrollRef,
}: {
  active: SectionKey | null;
  panels: Record<SectionKey, React.ReactNode>;
  onBack?: () => void;
  onTab?: (k: SectionKey) => void;
  scrollRef?: React.Ref<HTMLDivElement>;
}) {
  const current = MENU.find((m) => m.key === active);
  return (
    <section className="panel" aria-hidden={active === null} inert={active === null}>
      <header className="panel-head">
        <button className="back" onClick={onBack}>
          <span aria-hidden="true">◀</span> Back <kbd>Esc</kbd>
        </button>
        <nav className="tabs" aria-label="Sections">
          {MENU.map((m) => (
            <a
              key={m.key}
              href={`#${m.key}`}
              className={m.key === active ? "on" : ""}
              aria-current={m.key === active ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                if (m.key !== active) onTab?.(m.key);
              }}
            >
              {m.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="panel-scroll" ref={scrollRef}>
        {current && (
          <div className="panel-body" key={current.key}>
            <h2 className="panel-title">
              <span>{current.label}</span>
            </h2>
            {panels[current.key]}
            <p className="panel-foot">
              <kbd>←</kbd>
              <kbd>→</kbd> switch section · <kbd>Esc</kbd> back · updated {profile.updated}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function MenuShell({ panels }: { panels: Record<SectionKey, React.ReactNode> }) {
  const [active, setActive] = useState<SectionKey | null>(null);
  const [cursor, setCursor] = useState(0);
  const [wipe, setWipe] = useState(0);
  const [intro, setIntro] = useState<{ n: number; key: SectionKey } | null>(null);
  // After the phone intro the real page must appear exactly as the overlay
  // showed it, so its entrance animations and transitions are skipped.
  const [still, setStill] = useState(false);
  const activeRef = useRef<SectionKey | null>(null);
  const pending = useRef<(() => void) | null>(null);
  const timers = useRef<number[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  const { reduced: reducedMotion, toggle: toggleMotion } = useMotion();
  const reduced = useRef(reducedMotion);
  useEffect(() => {
    reduced.current = reducedMotion;
  }, [reducedMotion]);

  const go = useCallback((next: SectionKey | null, push = true) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const apply = (stillEnter: boolean) => {
      pending.current = null;
      activeRef.current = next;
      setStill(stillEnter);
      setActive(next);
      setIntro(null);
      if (next) setCursor(MENU.findIndex((m) => m.key === next));
      if (push) history.pushState(null, "", next ? `#${next}` : location.pathname);
      panelRef.current?.scrollTo({ top: 0 });
    };
    if (reduced.current) {
      apply(true);
      return;
    }
    if (activeRef.current === null && next !== null) {
      pending.current = () => apply(true);
      setIntro((v) => ({ n: (v?.n ?? 0) + 1, key: next }));
      timers.current.push(window.setTimeout(() => apply(true), INTRO_MS));
      return;
    }
    setWipe((w) => w + 1);
    timers.current.push(window.setTimeout(() => apply(false), SWAP_MS));
  }, []);

  const skipIntro = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    pending.current?.();
  }, []);

  // Deep links and back/forward.
  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      activeRef.current = isKey(h) ? h : null;
      setActive(isKey(h) ? h : null);
      if (isKey(h)) setCursor(MENU.findIndex((m) => m.key === h));
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  // Game-style keyboard controls.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (intro) {
        e.preventDefault();
        skipIntro();
        return;
      }
      if (active === null) {
        if (e.key === "ArrowDown" || e.key === "s") {
          e.preventDefault();
          setCursor((c) => (c + 1) % MENU.length);
        } else if (e.key === "ArrowUp" || e.key === "w") {
          e.preventDefault();
          setCursor((c) => (c - 1 + MENU.length) % MENU.length);
        } else if (e.key === "Enter" && t.tagName !== "A" && t.tagName !== "BUTTON") {
          e.preventDefault();
          go(MENU[cursor].key);
        }
      } else {
        if (e.key === "Escape" || e.key === "Backspace") {
          e.preventDefault();
          go(null);
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const i = MENU.findIndex((m) => m.key === active);
          const n = (i + (e.key === "ArrowRight" ? 1 : -1) + MENU.length) % MENU.length;
          go(MENU[n].key);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, cursor, go, intro, skipIntro]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const shellClass = (open: boolean, extra = "") =>
    `shell ${open ? "is-open" : "is-home"} ${reducedMotion ? "motion-reduced" : ""} ${extra}`;

  return (
    <div className={shellClass(active !== null, still ? "is-still" : "")}>
      <Backdrop />
      <DateStamp />
      <MotionToggle reduced={reducedMotion} onToggle={toggleMotion} />

      {/* HOME */}
      <section className="home" aria-hidden={active !== null} inert={active !== null}>
        <div className="home-left">
          <p className="tagline">
            <span>CS + Data Science</span>
            <span>Rutgers ’27</span>
          </p>
          <h1 className="title">
            <RansomTitle text="Animesh" />
            <RansomTitle text="Jadhav" className="ransom-2" />
          </h1>
          <p className="summary">{profile.summary}</p>
          <nav className="quicklinks" aria-label="Contact">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <Figure index={cursor} reduced={reducedMotion} />

        <nav className="menu" aria-label="Sections">
          <ul>
            {MENU.map((m, i) => (
              <li key={m.key} className={i === cursor ? "on" : ""} style={{ "--i": i } as React.CSSProperties}>
                <a
                  href={`#${m.key}`}
                  onMouseEnter={() => setCursor(i)}
                  onFocus={() => setCursor(i)}
                  onClick={(e) => {
                    e.preventDefault();
                    go(m.key);
                  }}
                >
                  <span className="menu-hl" aria-hidden="true" />
                  <span className="menu-label">{m.label}</span>
                  <span className="menu-hint">{m.hint}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="keys" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> Select
          </span>
          <span>
            <kbd>Enter</kbd> Open
          </span>
        </p>
      </section>

      <PanelView active={active} panels={panels} onBack={() => go(null)} onTab={(k) => go(k)} scrollRef={panelRef} />

      {intro && (
        <div className="intro" key={`i${intro.n}`} onClick={skipIntro} aria-hidden="true">
          <div className="intro-dim" />
          <div className="intro-slash" />
          <div className="intro-lines" />
          <div className="phone-rig">
            {/* The section itself, at full viewport size, clipped to the phone window. */}
            <div className="phone-page" inert>
              <div className={shellClass(true, "is-still")}>
                <Backdrop />
                <DateStamp />
                <MotionToggle reduced={reducedMotion} />
                <PanelView active={intro.key} panels={panels} />
              </div>
              <div className="phone-flicker" />
            </div>
            <div className="phone-frame">
              <span className="phone-notch" />
            </div>
          </div>
        </div>
      )}

      {wipe > 0 && (
        <div className="wipe" key={wipe} aria-hidden="true" style={{ "--wipe": `${WIPE_MS}ms` } as React.CSSProperties}>
          <div className="wipe-red" />
          <div className="wipe-black" />
          <div className="wipe-white" />
        </div>
      )}
    </div>
  );
}

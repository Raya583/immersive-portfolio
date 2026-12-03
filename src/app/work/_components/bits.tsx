"use client";

import { useEffect, useRef, useState } from "react";

/** Small interactive pieces used on the home page. */

/** Cycles through short phrases in the hero. Static for reduced motion. */
export function RotatingVerb({ words }: { words: readonly string[] }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setOut(true);
      window.setTimeout(() => {
        setI((n) => (n + 1) % words.length);
        setOut(false);
      }, 280);
    }, 2800);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    // aria-live off: it changes every few seconds and would nag a screen reader.
    <span className={`w-verb${out ? " is-out" : ""}`}>{words[i]}</span>
  );
}

/** A number that counts up the first time it is seen. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to); // final value first: correct with no JS or reduced motion

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1100;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <span ref={ref}>{n.toLocaleString("en-US")}</span>;
}

/** One-at-a-time disclosure list. */
export function Accordion({
  items,
  idPrefix,
}: {
  items: { head: string; meta?: string; body: string }[];
  idPrefix: string;
}) {
  const [open, setOpen] = useState<number>(0);
  return (
    <div className="w-acc">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.head} className={`w-acc-item${isOpen ? " is-open" : ""}`}>
            <h3>
              <button
                type="button"
                id={`${idPrefix}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-p${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="w-acc-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="w-acc-head">{it.head}</span>
                {it.meta && <span className="w-acc-meta">{it.meta}</span>}
                <span className="w-acc-plus" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${idPrefix}-p${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-b${i}`}
              className="w-acc-panel"
              hidden={!isOpen}
            >
              <p>{it.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Tabs with arrow-key support. */
export function SkillTabs({
  groups,
}: {
  groups: { label: string; items: string[] }[];
}) {
  const all = { label: "All", items: groups.flatMap((g) => g.items) };
  const tabs = [all, ...groups];
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else return;
    e.preventDefault();
    setSel(n);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Skill groups" className="w-tabs">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`sk-t${i}`}
            aria-selected={sel === i}
            aria-controls="sk-panel"
            tabIndex={sel === i ? 0 : -1}
            onClick={() => setSel(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="sk-panel"
        aria-labelledby={`sk-t${sel}`}
        className="w-skill-panel"
      >
        <ul className="w-chips" key={sel}>
          {(tabs[sel]?.items ?? []).map((s, i) => (
            <li key={s} style={{ animationDelay: `${i * 18}ms` }}>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Copies the email address, with a polite confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <>
      <button type="button" className="w-btn w-btn--ghost" onClick={copy}>
        {done ? "Copied ✓" : "Copy email"}
      </button>
      <span className="w-sr" role="status">
        {done ? "Email address copied" : ""}
      </span>
    </>
  );
}

/** A thin reading-progress bar for case studies. */
export function ReadingBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return <div className="w-progress" ref={ref} aria-hidden="true" />;
}

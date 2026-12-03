"use client";

import { useRef, useState } from "react";

export type Chapter = { id: string; label: string; heading: string; body: string };

/** The "about me" story, one chapter at a time. */
export function Story({ chapters }: { chapters: Chapter[] }) {
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = chapters[sel] ?? chapters[0];
  if (!cur) return null;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % chapters.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      n = (i - 1 + chapters.length) % chapters.length;
    else return;
    e.preventDefault();
    setSel(n);
    refs.current[n]?.focus();
  };

  return (
    <div className="w-story">
      <div role="tablist" aria-label="My story" className="w-story-tabs">
        {chapters.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`st-t${i}`}
            aria-selected={sel === i}
            aria-controls="st-panel"
            tabIndex={sel === i ? 0 : -1}
            onClick={() => setSel(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            {c.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="st-panel"
        aria-labelledby={`st-t${sel}`}
        className="w-story-panel"
        key={cur.id}
      >
        <h3>{cur.heading}</h3>
        <p>{cur.body}</p>
      </div>
    </div>
  );
}

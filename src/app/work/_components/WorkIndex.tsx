"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export type IndexItem = {
  slug: string;
  title: string;
  hook: string;
  tech: string[];
  thumb: string | null;
  bg: string;
  ink: string;
};

/** Stand-in picture for RIMS, which is a private tool with no screenshots. */
function DataModel() {
  return (
    <div className="w-dm" aria-hidden="true">
      <div className="w-dm-box">
        <b>Department</b>
        <span>EEE</span>
      </div>
      <span className="w-dm-arrow">→</span>
      <div className="w-dm-box">
        <b>Faculty</b>
        <span>faculty · admin</span>
      </div>
      <span className="w-dm-arrow">→</span>
      <div className="w-dm-stack">
        <div className="w-dm-box">
          <b>Publications</b>
        </div>
        <div className="w-dm-box">
          <b>Patents</b>
        </div>
        <div className="w-dm-box">
          <b>Funded projects</b>
        </div>
      </div>
    </div>
  );
}

/**
 * The work, as an index. Point at (or tab to) a row and the panel beside it
 * shows that project in its own colour. On a phone the panel is hidden and each
 * row carries its own picture instead.
 */
export function WorkIndex({ items }: { items: IndexItem[] }) {
  const [i, setI] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const cur = items[i] ?? items[0];
  if (!cur) return null;

  /**
   * Floods the whole Selected-work band with the project's colour while a row
   * is hovered or focused, and swaps the text colours so it stays readable.
   * Done on the enclosing section with CSS variables, so every child follows.
   */
  const paint = (n: number) => {
    setI(n);
    const it = items[n];
    const band = root.current?.closest("section");
    if (!it || !band) return;
    band.classList.add("is-painted");
    band.style.setProperty("--paint", it.bg);
    band.style.setProperty("--paint-ink", it.ink);
  };
  const clear = () => {
    const band = root.current?.closest("section");
    band?.classList.remove("is-painted");
  };

  return (
    <div
      className="w-index"
      ref={root}
      onMouseLeave={clear}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) clear();
      }}
    >
      <ol className="w-index-list">
        {items.map((it, n) => (
          <li key={it.slug} className={n === i ? "is-active" : undefined}>
            <Link
              href={`/work/${it.slug}`}
              onMouseEnter={() => paint(n)}
              onFocus={() => paint(n)}
            >
              <span className="w-index-no" aria-hidden="true">
                {String(n + 1).padStart(2, "0")}
              </span>
              <span className="w-index-body">
                <span className="w-index-title">{it.title}</span>
                <span className="w-index-hook">{it.hook}</span>
                {it.tech.length > 0 && (
                  <span className="w-index-tech">
                    {it.tech.slice(0, 4).join(" · ")}
                  </span>
                )}
              </span>
              <span className="w-index-go" aria-hidden="true">
                →
              </span>
            </Link>
            <div
              className="w-index-inline"
              style={{ background: it.bg }}
              aria-hidden="true"
            >
              {it.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={it.thumb} alt="" loading="lazy" />
              ) : (
                <DataModel />
              )}
            </div>
          </li>
        ))}
      </ol>

      <div
        className="w-index-panel"
        style={{ background: cur.bg, color: cur.ink }}
        aria-hidden="true"
      >
        {items.map((it, n) => (
          <div
            key={it.slug}
            className={`w-index-shot${n === i ? " is-on" : ""}`}
          >
            {it.thumb ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={it.thumb} alt="" loading="lazy" />
            ) : (
              <DataModel />
            )}
          </div>
        ))}
        <span className="w-index-tag">{cur.title}</span>
      </div>
    </div>
  );
}

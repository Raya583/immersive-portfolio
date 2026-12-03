"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme";

type Item = { id: string; label: string };

/**
 * The top bar. Highlights the section you are reading, collapses to a menu on
 * a phone, and carries the theme switch and the résumé link.
 *
 * On the home page `sections` are anchors to scroll to. On a case-study page
 * there is nothing to spy on, so the links point back to the home page.
 */
export function Nav({
  items,
  name,
  initials,
  resumeHref,
  spy = true,
}: {
  items: readonly Item[];
  name: string;
  initials: string;
  resumeHref: string;
  spy?: boolean;
}) {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: the section crossing the middle of the screen is "current".
  useEffect(() => {
    if (!spy) return;
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (els.length === 0 || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items, spy]);

  // Close the menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (spy ? `#${id}` : `/#${id}`);

  return (
    <header className={`w-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="w-nav-in">
        <Link href="/" className="w-brand" aria-label={`${name}, home`}>
          <span className="w-mark" aria-hidden="true">
            {initials}
          </span>
          <span className="w-brand-name">{name}</span>
        </Link>

        <nav
          aria-label="Primary"
          className={`w-links${open ? " is-open" : ""}`}
          id="w-links"
        >
          {items.map((i) => (
            <a
              key={i.id}
              href={href(i.id)}
              className={active === i.id ? "is-active" : undefined}
              aria-current={active === i.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {i.label}
            </a>
          ))}
        </nav>

        <div className="w-nav-tools">
          <ThemeToggle />
          <a className="w-btn w-btn--solid w-btn--sm" href={resumeHref}>
            Résumé
          </a>
          <button
            type="button"
            className="w-icon-btn w-menu-btn"
            aria-expanded={open}
            aria-controls="w-links"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

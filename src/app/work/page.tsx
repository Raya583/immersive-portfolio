import Link from "next/link";
import {
  achievements,
  origins,
  projects,
  type Project,
} from "@/content/portfolio";
import {
  INSPIRATION,
  NAV,
  ORDER,
  PRINCIPLES,
  SITE,
  SKILL_GROUPS,
  accentFor,
  slugOf,
} from "./data";
import { Nav } from "./_components/Nav";
import { Reveal } from "./_components/Reveal";
import {
  Accordion,
  CopyEmail,
  RotatingVerb,
  SkillTabs,
} from "./_components/bits";
import { WorkIndex, type IndexItem } from "./_components/WorkIndex";
import { Story } from "./_components/Story";

const byTitle = (title: string): Project | undefined =>
  projects.find((p) => p.title === title);

const ordered = ORDER.map(byTitle).filter((p): p is Project => Boolean(p));

const indexItems: IndexItem[] = ordered.map((p) => {
  const a = accentFor(p.title);
  return {
    slug: slugOf(p.title),
    title: p.title,
    hook: p.hook ?? p.description ?? "",
    tech: p.tech,
    thumb: p.thumbnail ?? null,
    bg: a.bg,
    ink: a.ink,
  };
});

const GLYPH: Record<string, string> = {
  piano: "♪",
  dance: "✦",
  mic: "◉",
  star: "★",
};

export default function WorkHome() {
  const roles = [...origins.experience.items].reverse();
  const chapters = [
    { id: "roots", label: "Roots", ...origins.roots },
    { id: "spark", label: "The spark", ...origins.spark },
    { id: "who", label: "Who I am", ...origins.whoIAm },
  ];

  return (
    <>
      <a className="w-skip" href="#work">
        Skip to work
      </a>
      <Nav
        items={NAV}
        name={SITE.name}
        initials={SITE.initials}
        resumeHref={SITE.resumePdf}
      />

      <main id="top">
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="w-hero" aria-labelledby="hero-h">
          <div className="w-hero-copy">
            <p className="w-eyebrow">
              {SITE.role} · Bengaluru
            </p>
            <h1 id="hero-h">{SITE.headline}</h1>
            <p className="w-hero-line">
              A designer who <RotatingVerb words={SITE.verbs} />
            </p>
            <p className="w-lead">{SITE.lead}</p>
            <div className="w-actions">
              <a className="w-btn w-btn--solid" href="#work">
                See the work
              </a>
              <a className="w-btn w-btn--ghost" href={SITE.resumePdf}>
                Résumé (PDF)
              </a>
            </div>
          </div>
          <div className="w-hero-art" aria-hidden="true">
            <div className="w-sun" />
            <div className="w-arch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SITE.portrait} alt="" />
            </div>
          </div>
        </section>

        {/* ── WORK ─────────────────────────────────────────────── */}
        <section id="work" className="w-section" aria-labelledby="work-h">
          <Reveal>
            <p className="w-kicker">01 · Selected work</p>
            <h2 id="work-h" className="w-h2">
              Five projects, each with a case study.
            </h2>
            <p className="w-sub">
              Point at a row to preview it, then open it for the full story.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <WorkIndex items={indexItems} />
          </Reveal>
        </section>

        {/* ── ABOUT ────────────────────────────────────────────── */}
        <section id="about" className="w-section" aria-labelledby="about-h">
          <Reveal>
            <p className="w-kicker">02 · About me</p>
            <h2 id="about-h" className="w-h2">
              Kanpur to Bengaluru, by way of a competition.
            </h2>
            <Story chapters={chapters} />
          </Reveal>

          <Reveal delay={60}>
            <h3 className="w-h3">How I work</h3>
            <Accordion
              idPrefix="pr"
              items={PRINCIPLES.map((p) => ({
                head: p.title,
                meta: p.body,
                body: p.detail,
              }))}
            />
          </Reveal>

          <Reveal delay={60}>
            <h3 className="w-h3">Beyond the screen</h3>
            <ul className="w-talents">
              {origins.beyond.items.map((t) => (
                <li key={t.label}>
                  <span className="w-glyph" aria-hidden="true">
                    {GLYPH[t.icon] ?? "✦"}
                  </span>
                  <b>{t.label}</b>
                  <span>{t.body}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={60}>
            <div className="w-twin">
              <div>
                <h3 className="w-h3">Community</h3>
                <ul className="w-plain">
                  {origins.leadership.items.map((l) => (
                    <li key={l.name}>
                      <b>{l.name}</b>
                      <span>{l.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="w-h3">Where I&apos;m headed</h3>
                <p className="w-prose">{origins.headed.body}</p>
                <p className="w-prose w-prose--soft">{INSPIRATION}</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── EXPERIENCE ───────────────────────────────────────── */}
        <section
          id="experience"
          className="w-section w-section--tint"
          aria-labelledby="exp-h"
        >
          <Reveal>
            <p className="w-kicker">03 · Experience</p>
            <h2 id="exp-h" className="w-h2">
              Where I&apos;ve built.
            </h2>
            <Accordion
              idPrefix="ex"
              items={roles.map((r) => ({
                head: r.role.split(" · ")[0] ?? r.role,
                meta: `${r.org} · ${r.period}`,
                body: r.body ?? "",
              }))}
            />
          </Reveal>
        </section>

        {/* ── SKILLS ───────────────────────────────────────────── */}
        <section id="skills" className="w-section" aria-labelledby="sk-h">
          <Reveal>
            <p className="w-kicker">04 · Skills</p>
            <h2 id="sk-h" className="w-h2">
              Design on one side, code on the other.
            </h2>
            <SkillTabs groups={SKILL_GROUPS} />
          </Reveal>
        </section>

        {/* ── RECOGNITION ──────────────────────────────────────── */}
        <section className="w-section w-section--tint" aria-labelledby="rec-h">
          <Reveal>
            <p className="w-kicker">05 · Recognition</p>
            <h2 id="rec-h" className="w-h2">
              Competitions and awards.
            </h2>
            <ul className="w-awards">
              {achievements.map((a) => (
                <li key={a.title}>
                  <span className="w-place">{a.placement}</span>
                  <div>
                    <h3>{a.event}</h3>
                    <p>{a.title}</p>
                  </div>
                  {a.links?.certificate && (
                    <a
                      href={a.links.certificate}
                      className="w-btn w-btn--ghost w-btn--sm"
                    >
                      Certificate
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ── CONTACT ──────────────────────────────────────────── */}
        <section id="contact" className="w-section w-contact" aria-labelledby="c-h">
          <Reveal>
            <p className="w-kicker">06 · Contact</p>
            <h2 id="c-h" className="w-big">
              Let&apos;s build something people understand.
            </h2>
            <p className="w-sub">
              Open to product design and UX/UI roles. B.E. in Electrical and
              Electronics Engineering, Dayananda Sagar College of Engineering,
              2023 – 2027.
            </p>
            <div className="w-actions">
              <a className="w-btn w-btn--solid" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              <CopyEmail email={SITE.email} />
              <a className="w-btn w-btn--ghost" href={SITE.linkedin}>
                LinkedIn
              </a>
              <a className="w-btn w-btn--ghost" href={SITE.behance}>
                Behance
              </a>
              <a className="w-btn w-btn--ghost" href={SITE.resumePdf}>
                Résumé (PDF)
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="w-footer">
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <Link href="/realm">Explore my realm →</Link>
      </footer>
    </>
  );
}

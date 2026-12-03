"use client";

import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { projects } from "@/content/portfolio";
import { themeFor, themeVars } from "@/config/projectThemes";
import { CaseStudy } from "@/components/sections/ForgePage";
import { DriftField } from "@/components/flair/DriftField";

/**
 * A case study in the project's OWN clothes: the same themed page, floating
 * shapes and cats as on the map site, reached from the clean site. It reuses
 * that page's component and stylesheet rather than copying them, so a change
 * to a project's theme shows up in both places.
 */
export function CaseView({ title }: { title: string }) {
  const router = useRouter();
  const project = projects.find((p) => p.title === title);
  if (!project) return null;

  return (
    <section
      className="section-page"
      data-project={project.title}
      aria-label={project.title}
      style={themeVars(themeFor(project.title)) as CSSProperties}
    >
      <DriftField project={project.title} />
      <div className="section-inner">
        <CaseStudy project={project} onBack={() => router.push("/#work")} backLabel="All work" />
      </div>
    </section>
  );
}

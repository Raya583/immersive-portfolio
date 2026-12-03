import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/portfolio";
import { SITE, slugOf } from "../data";
import { CaseView } from "./CaseView";

/**
 * One case study. The page itself is the themed case study from the map site
 * (see CaseView), so each project looks the way it was designed: its own
 * palette, type, floating shapes and cats.
 */

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: slugOf(p.title) }));
}

const find = (slug: string) => projects.find((p) => slugOf(p.title) === slug);

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  return {
    title: `${p.title} · ${SITE.name}`,
    description: p.overview ?? p.hook ?? p.description,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) notFound();
  return <CaseView title={p.title} />;
}

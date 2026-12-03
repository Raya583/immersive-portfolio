import type { Metadata } from "next";
import "./work.css";
import { WorkShell } from "./_components/theme";

export const metadata: Metadata = {
  title: "Yashwardhan Singh · Product Designer",
  description:
    "Product designer who designs data-rich interfaces and builds them in React, Next.js and TypeScript. Selected work, case studies and résumé.",
};

/**
 * The clean version of the portfolio. Its theme is scoped under `.work`, so
 * nothing here can leak into the map site and nothing there can restyle this.
 */
export default function WorkLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <WorkShell>
      {/* If scripts are off, the reveal-on-scroll must not leave things hidden. */}
      <noscript>
        <style>{`.work .rv{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      {children}
    </WorkShell>
  );
}

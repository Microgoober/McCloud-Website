// app/projects/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import { SetPageTitle } from "@/components/layout/SetPageTitle";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects · My Site",
  description: "Selected software projects.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <SetPageTitle title="Projects" />
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Write-ups, documentation, and source for selected projects.
      </p>

      <ul className="mt-6 flex flex-col gap-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="block rounded-lg border border-neutral-200 bg-white p-4 hover:border-neutral-300 hover:bg-neutral-50"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold text-neutral-900">
                  {p.name}
                </span>
                <span className="text-xs text-neutral-500">{p.status}</span>
              </div>
              <p className="mt-0.5 text-sm text-neutral-600">{p.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
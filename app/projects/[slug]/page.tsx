// app/projects/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SetPageTitle } from "@/components/layout/SetPageTitle";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found · My Site" };
  return {
    title: `${project.name} · My Site`,
    description: project.tagline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <SetPageTitle title={project.name} />

      {/* ---------- Hero ---------- */}
      <header>
        <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500">
          <span>{project.status}</span>
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          {project.name}
        </h1>
        <p className="mt-1 text-neutral-600">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.playUrl && (
            <a
              href={project.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
            >
              Play / Download on itch.io
            </a>
          )}
          {project.repos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={
                project.playUrl
                  ? "rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
                  : "rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
              }
            >
              View on {repo.label}
            </a>
          ))}
          <Link
            href="#documentation"
            className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
          >
            Download Documents
          </Link>
        </div>
      </header>

      {/* ---------- Poster ---------- */}
      {project.posterSrc && (
        <section className="mt-10">
          <a
            href={project.posterSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-lg border border-neutral-200 bg-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.posterSrc}
              alt={project.posterAlt ?? project.name}
              className="h-auto w-full"
            />
          </a>
          <p className="mt-2 text-xs text-neutral-500">
            Click to open full size.
          </p>
        </section>
      )}

      {/* ---------- Overview ---------- */}
      <section className="mt-10">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Overview
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-neutral-700">
          {project.overview.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section className="mt-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {project.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-lg border border-neutral-200 bg-white p-4"
            >
              <h3 className="text-sm font-semibold text-neutral-900">
                {pillar.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- References (external links, optional) ---------- */}
      {project.links && project.links.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            References
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Documentation ---------- */}
      {project.docs.length > 0 && (
        <section id="documentation" className="mt-10 scroll-mt-20">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Documentation
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.docs.map((doc) => (
              <a
                key={doc.href}
                href={doc.href}
                download
                className="flex items-start justify-between gap-3 rounded-lg border border-neutral-200 bg-white p-4 hover:border-neutral-300 hover:bg-neutral-50"
              >
                <div>
                  <div className="text-sm font-medium text-neutral-900">
                    {doc.title}
                  </div>
                  <div className="mt-0.5 text-xs text-neutral-500">
                    {doc.description}
                  </div>
                </div>
                <span className="shrink-0 rounded bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600">
                  {doc.format}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Repo strip ---------- */}
      <section className="mt-10 rounded-lg border border-neutral-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-neutral-900">
          Source code
        </h2>
        <p className="mt-1 text-sm text-neutral-600">
          The full project — notebooks, scripts, and data — lives in the Git
          repository.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.repos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
            >
              {repo.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
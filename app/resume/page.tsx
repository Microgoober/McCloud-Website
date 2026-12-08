// app/resume/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import { SetPageTitle } from "@/components/layout/SetPageTitle";
import { resume } from "@/data/resume";

export const metadata: Metadata = {
  title: `Resume · ${resume.name}`,
  description: resume.profile.summary.slice(0, 160),
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 border-b border-neutral-200 pb-2 text-sm font-semibold uppercase tracking-wide text-neutral-500">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SetPageTitle title="Resume" />

      {/* Header + downloads */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {resume.name}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            {resume.contact.location}
          </p>
          <p className="mt-1 text-sm text-neutral-600">
            {resume.contact.phone} ·{" "}
            <a
              href={`mailto:${resume.contact.email}`}
              className="underline hover:text-neutral-900"
            >
              {resume.contact.email}
            </a>
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          {resume.downloads.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-700"
              // Force download rather than navigate-to-preview where supported.
              download
            >
              {d.label}
            </Link>
          ))}
        </div>
      </header>

      {/* Profile */}
      <Section title="Profile">
        <p className="text-sm leading-relaxed text-neutral-700">
          {resume.profile.summary}
        </p>
      </Section>

      {/* Experience */}
      <Section title="Experience">
        <div className="flex flex-col gap-6">
          {resume.experience.map((job) => (
            <div key={`${job.company}-${job.role}`}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-sm font-semibold text-neutral-900">
                  {job.role}
                </h3>
                <span className="text-xs text-neutral-500">{job.dates}</span>
              </div>
              <p className="text-xs text-neutral-500">
                {job.company} · {job.location}
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-neutral-700">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section title="Education">
        <div className="flex flex-col gap-4">
          {resume.education.map((ed) => (
            <div key={ed.institution}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-sm font-semibold text-neutral-900">
                  {ed.degree}
                </h3>
                <span className="text-xs text-neutral-500">{ed.dates}</span>
              </div>
              <p className="text-xs text-neutral-500">
                {ed.institution} · {ed.location}
                {ed.note ? ` · ${ed.note}` : ""}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section title="Projects">
        <div className="flex flex-col gap-4">
          {resume.projects.map((p) => (
            <div key={p.name}>
              <h3 className="text-sm font-semibold text-neutral-900">
                {p.name}{" "}
                <span className="font-normal text-neutral-500">
                  — {p.subtitle}
                </span>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-700">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section title="Skills & Languages">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Programming
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {resume.programming.map((s) => (
                <li
                  key={s}
                  className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Tools & Software
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {resume.tools.map((s) => (
                <li
                  key={s}
                  className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Core Skills
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {resume.coreSkills.map((s) => (
                <li
                  key={s}
                  className="rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}
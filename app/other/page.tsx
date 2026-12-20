// app/other/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import { SetPageTitle } from "@/components/layout/SetPageTitle";

export const metadata: Metadata = {
  title: "Other · My Site",
  description: "Pages that aren't games or projects.",
};

const otherPages = [
  {
    href: "/resume",
    name: "Resume",
    description: "Experience, education, projects, and skills.",
  },
];

export default function OtherPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <SetPageTitle title="All Other" />
      <h1 className="text-2xl font-semibold tracking-tight">Other</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Pages that aren&apos;t games or projects.
      </p>

      <ul className="mt-6 flex flex-col gap-3">
        {otherPages.map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className="block rounded-lg border border-neutral-200 bg-white p-4 hover:border-neutral-300 hover:bg-neutral-50"
            >
              <div className="text-sm font-semibold text-neutral-900">
                {p.name}
              </div>
              <p className="mt-0.5 text-sm text-neutral-600">
                {p.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
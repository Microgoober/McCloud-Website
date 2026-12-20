// app/games/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import { SetPageTitle } from "@/components/layout/SetPageTitle";
import { games } from "@/data/games";

export const metadata: Metadata = {
  title: "Games · My Site",
  description: "Playable browser games.",
};

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <SetPageTitle title="All Games" />
      <h1 className="text-2xl font-semibold tracking-tight">Games</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Small playable games — browser-based, no install.
      </p>

      <ul className="mt-6 flex flex-col gap-3">
        {games.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/games/${g.slug}`}
              className="block rounded-lg border border-neutral-200 bg-white p-4 hover:border-neutral-300 hover:bg-neutral-50"
            >
              <div className="text-sm font-semibold text-neutral-900">
                {g.name}
              </div>
              <p className="mt-0.5 text-sm text-neutral-600">
                {g.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
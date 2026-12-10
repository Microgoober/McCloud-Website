// components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { footerLinks } from "@/lib/navigation";

export function Footer() {
  // Start with a stable placeholder; fill in the real year after mount.
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 py-4 text-sm text-neutral-500 sm:flex-row">
      <span>
        © {year ?? "…"} My Site. All rights reserved.
      </span>

      <nav className="flex flex-wrap items-center gap-x-4 gap-y-1" aria-label="Footer">
        {footerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-neutral-900 hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
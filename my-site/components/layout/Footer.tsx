// components/layout/Footer.tsx
import Link from "next/link";

import { footerLinks } from "@/lib/navigation";

export function Footer() {
  return (
    <div className="flex flex-col items-center justify-between gap-3 px-4 py-4 text-sm text-neutral-500 sm:flex-row">
      <span>
        © {new Date().getFullYear()} My Site. All rights reserved.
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
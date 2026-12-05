// components/layout/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { sidebarGroups } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="
        group fixed left-0 top-14 z-30
        flex h-[calc(100vh-3.5rem)] w-14 flex-col
        overflow-hidden border-r border-neutral-200 bg-white
        transition-[width] duration-200 ease-out
        hover:w-56
      "
      aria-label="Primary navigation"
    >
      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto p-2">
        {sidebarGroups.map((group) => (
          <div key={group.label}>
            {/* Group label — hidden until the sidebar expands. */}
            <div className="mb-1 h-5 whitespace-nowrap px-2 text-xs font-medium uppercase tracking-wide text-neutral-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {group.label}
            </div>

            <ul className="flex flex-col gap-1">
              {group.links.map((link) => {
                const active =
                  pathname === link.href || pathname.startsWith(link.href + "/");

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      title={link.label}
                      className={[
                        "flex h-9 items-center rounded px-2 text-sm",
                        "whitespace-nowrap transition-colors",
                        active
                          ? "bg-neutral-900 text-white"
                          : "text-neutral-700 hover:bg-neutral-100",
                      ].join(" ")}
                    >
                      {/* Collapsed: show first letter as an icon-ish marker. */}
                      <span className="inline-block w-5 shrink-0 text-center text-xs font-semibold">
                        {link.label.charAt(0)}
                      </span>
                      {/* Full label — revealed on hover. */}
                      <span className="ml-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
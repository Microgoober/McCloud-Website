// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

import { AppShell } from "@/components/layout/AppShell";
import { PageTitleProvider } from "@/components/layout/PageTitleContext";
import { siteConfig } from "@/lib/navigation";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: "Long-term TypeScript web project.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <PageTitleProvider>
          <AppShell>{children}</AppShell>
        </PageTitleProvider>
      </body>
    </html>
  );
}
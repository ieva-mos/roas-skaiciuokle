"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/skaiciuokle", label: "Skaičiuoklė" },
  { href: "/kainos", label: "Kainos" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="nav-glass sticky top-0 z-10 border-b border-line">
      <div className="mx-auto max-w-5xl px-5 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center min-h-11 font-semibold tracking-tight">
          ROAS<span className="text-accent">.</span>skaičiuoklė
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {NAV.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`press inline-flex items-center min-h-11 rounded-full px-3 ${
                  active ? "bg-surface text-fg font-medium" : "text-muted hover:text-fg"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

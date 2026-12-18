"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isNavActive, type NavMatch } from "@/config/navigation";

/** Primary nav link that marks itself as the current page */
export function NavLink({ href, match, children }: { href: string; match: NavMatch; children: ReactNode }) {
  const active = isNavActive(usePathname(), href, match);
  return (
    <Link className="nav-link" href={href} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

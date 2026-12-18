"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { navVariantFor } from "@/config/navigation";
import { cn } from "@/lib/cn";

const SCROLLED_OFFSET_PX = 40;

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const isScrolled = () => window.scrollY > SCROLLED_OFFSET_PX;

interface NavShellProps {
  logo: ReactNode;
  /** <li> items of the primary navigation */
  links: ReactNode;
  /** Search, language switcher, CTA */
  actions: ReactNode;
  menuLabel: string;
  navLabel: string;
}

/**
 * Fixed header chrome: picks the colour variant from the route, turns solid on scroll,
 * and owns the mobile menu. Everything inside is server-rendered and passed in.
 */
export function NavShell({ logo, links, actions, menuLabel, navLabel }: NavShellProps) {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeScroll, isScrolled, () => false);
  // The menu is open for the page it was opened on — navigating closes it without an effect
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const variant = navVariantFor(pathname);

  const closeOnLinkClick = (e: MouseEvent) => {
    if ((e.target as Element).closest("a")) setOpenOn(null);
  };

  return (
    <nav aria-label={navLabel} className={cn("site-nav", variant !== "transparent" && variant, scrolled && "scrolled")}>
      <div className="page-container flex h-18 items-center justify-between gap-4">
        {logo}
        <ul id="primary-links" className={cn("nav-links", open && "open")} onClick={closeOnLinkClick}>
          {links}
        </ul>
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {actions}
          <span className="nav-mobile">
            <button
              type="button"
              aria-label={menuLabel}
              aria-controls="primary-links"
              aria-expanded={open}
              onClick={() => setOpenOn(open ? null : pathname)}
              className="nav-icon grid size-10 cursor-pointer place-items-center rounded-lg text-white transition-colors hover:bg-white/10"
            >
              <Menu className="size-6" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </span>
        </div>
      </div>
    </nav>
  );
}

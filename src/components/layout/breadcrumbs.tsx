import Link from "next/link";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb trail; the last crumb is the current page. `tone` matches the hero behind it. */
export function Breadcrumbs({ items, label, tone = "dark" }: { items: readonly Crumb[]; label: string; tone?: "dark" | "light" }) {
  return (
    <nav aria-label={label}>
      <ol className={cn(tone === "dark" ? "crumbs" : "flex flex-wrap items-center gap-2 text-sm text-sand-600")}>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={tone === "light" ? "hover:text-brand-700" : undefined}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "light" ? "text-brand-900" : undefined}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

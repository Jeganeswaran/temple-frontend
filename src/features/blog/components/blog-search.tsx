"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Input, Label } from "@/components/ui/form-controls";
import { ANCHORS } from "@/config/routes";
import { cn } from "@/lib/cn";

const SEARCH_DEBOUNCE_MS = 200;

export interface BlogSearchState {
  q: string;
  tag: string;
}

export interface BlogTagOption {
  value: string;
  label: string;
  icon: string;
}

export interface BlogSearchLabels {
  search: string;
  searchPlaceholder: string;
  allTags: string;
  tagFilter: string;
  resultCount: string;
  removeFilter: string;
}

interface BlogSearchProps {
  initial: BlogSearchState;
  tags: readonly BlogTagOption[];
  labels: BlogSearchLabels;
  /** Breadcrumb + page title (server-rendered) */
  intro: ReactNode;
  /** Server-rendered results for the current URL */
  children: ReactNode;
}

function toSearch({ q, tag }: BlogSearchState): string {
  const params = new URLSearchParams();
  if (q.trim()) params.set("q", q.trim());
  if (tag) params.set("tag", tag);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

/**
 * Blog search + topic filter. State lives in the URL (shareable, back-button friendly);
 * the server re-renders the matching cards, passed in as `children`.
 */
export function BlogSearch({ initial, tags, labels, intro, children }: BlogSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const debounce = useRef<ReturnType<typeof setTimeout>>(undefined);
  const searchInput = useRef<HTMLInputElement>(null);

  // Tag links inside cards change the URL without remounting this component: follow them.
  // Only an external tag change resets state, so in-flight typing is never overwritten.
  const [urlTag, setUrlTag] = useState(initial.tag);
  if (urlTag !== initial.tag) {
    setUrlTag(initial.tag);
    setFilters(initial);
  }

  const navigate = (next: BlogSearchState) => startTransition(() => router.replace(`${pathname}${toSearch(next)}`, { scroll: false }));

  const update = (patch: Partial<BlogSearchState>, { debounced = false } = {}) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    clearTimeout(debounce.current);
    if (debounced) debounce.current = setTimeout(() => navigate(next), SEARCH_DEBOUNCE_MS);
    else navigate(next);
  };

  useEffect(() => {
    if (window.location.hash === `#${ANCHORS.search}`) searchInput.current?.focus();
    return () => clearTimeout(debounce.current);
  }, []);

  const activeTag = tags.find((t) => t.value === filters.tag);
  const chip = (selected: boolean) =>
    cn(
      "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors",
      selected ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-200 bg-white text-brand-700 hover:border-brand-700",
    );

  return (
    <>
      <header className="relative overflow-hidden bg-linear-to-br from-white via-sand-50 to-saffron-50 pt-18">
        <div className="pointer-events-none absolute -top-60 -right-24 size-130 rounded-full bg-radial from-gold-200/50 to-transparent to-70%" aria-hidden="true" />
        <div className="page-container relative z-10 pt-10 pb-8 sm:pt-14">
          {intro}
          <form
            role="search"
            className="mt-8 max-w-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              update({});
            }}
          >
            <Label className="sr-only" htmlFor={ANCHORS.search}>
              {labels.search}
            </Label>
            <Input
              ref={searchInput}
              id={ANCHORS.search}
              name="q"
              type="search"
              autoComplete="off"
              placeholder={labels.searchPlaceholder}
              value={filters.q}
              onChange={(e) => update({ q: e.target.value }, { debounced: true })}
              className="h-12 scroll-mt-28 rounded-full px-5"
            />
          </form>
          <div role="group" aria-label={labels.tagFilter} className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <button type="button" className={chip(!filters.tag)} aria-pressed={!filters.tag} onClick={() => update({ tag: "" })}>
              {labels.allTags}
            </button>
            {tags.map((tag) => (
              <button
                key={tag.value}
                type="button"
                className={chip(filters.tag === tag.value)}
                aria-pressed={filters.tag === tag.value}
                onClick={() => update({ tag: filters.tag === tag.value ? "" : tag.value })}
              >
                <span aria-hidden="true">{tag.icon}</span> {tag.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="pt-6 pb-20 lg:pb-28">
        <div className="page-container">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <p className="text-[15px] text-sand-700" aria-live="polite">
              {labels.resultCount}
            </p>
            {activeTag && (
              <button type="button" className="chip-dismiss" aria-label={`${labels.removeFilter}: ${activeTag.label}`} onClick={() => update({ tag: "" })}>
                {activeTag.icon} {activeTag.label} ✕
              </button>
            )}
            {filters.q.trim() && (
              <button type="button" className="chip-dismiss" aria-label={`${labels.removeFilter}: ${filters.q.trim()}`} onClick={() => update({ q: "" })}>
                🔍 “{filters.q.trim()}” ✕
              </button>
            )}
          </div>
          <div aria-busy={isPending} className={cn("transition-opacity", isPending && "opacity-60")}>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

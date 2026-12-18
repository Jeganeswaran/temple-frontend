"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Input, Label, Options, Select, type SelectOption } from "@/components/ui/form-controls";
import { ANCHORS } from "@/config/routes";
import { cn } from "@/lib/cn";

const SEARCH_DEBOUNCE_MS = 150;
export const ALL_DEITIES = "All";

export interface DirectoryFilterState {
  q: string;
  deity: string;
  region: string;
  group: string;
}

export interface DirectoryLabels {
  search: string;
  searchPlaceholder: string;
  deity: string;
  region: string;
  resultCount: string;
  /** Prefix for "remove filter" chip labels */
  removeFilter: string;
}

interface TempleDirectoryProps {
  initial: DirectoryFilterState;
  deityOptions: readonly SelectOption[];
  regionOptions: readonly SelectOption[];
  /** Name of the active sacred group filter, if any */
  groupLabel?: string;
  labels: DirectoryLabels;
  /** Breadcrumb + page title (server-rendered) */
  intro: ReactNode;
  /** Link shown next to the result count */
  aside: ReactNode;
  /** Server-rendered results for the current URL */
  children: ReactNode;
}

function toSearch({ q, deity, region, group }: DirectoryFilterState): string {
  const params = new URLSearchParams();
  if (q.trim()) params.set("q", q.trim());
  if (deity && deity !== ALL_DEITIES) params.set("deity", deity);
  if (region) params.set("region", region);
  if (group) params.set("group", group);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

/**
 * Directory filters. Filter state lives in the URL (shareable, back-button friendly);
 * the server re-renders the matching cards, passed in as `children`.
 */
export function TempleDirectory({ initial, deityOptions, regionOptions, groupLabel, labels, intro, aside, children }: TempleDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const debounce = useRef<ReturnType<typeof setTimeout>>(undefined);
  const searchInput = useRef<HTMLInputElement>(null);

  const navigate = (next: DirectoryFilterState) =>
    startTransition(() => router.replace(`${pathname}${toSearch(next)}`, { scroll: false }));

  const update = (patch: Partial<DirectoryFilterState>, { debounced = false } = {}) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    clearTimeout(debounce.current);
    if (debounced) debounce.current = setTimeout(() => navigate(next), SEARCH_DEBOUNCE_MS);
    else navigate(next);
  };

  useEffect(() => {
    // Links to /temples#q ("Search") land with the search box focused
    if (window.location.hash === `#${ANCHORS.search}`) searchInput.current?.focus();
    return () => clearTimeout(debounce.current);
  }, []);

  return (
    <>
      <header className="relative overflow-hidden bg-linear-to-br from-white via-sand-50 to-saffron-50 pt-18">
        <div className="pointer-events-none absolute -top-60 -right-24 size-[520px] rounded-full bg-radial from-gold-200/50 to-transparent to-70%" aria-hidden="true" />
        <div className="page-container relative z-10 pt-10 pb-8 sm:pt-14">
          {intro}
          <form
            role="search"
            className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_1fr_1fr]"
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
              className="h-12 scroll-mt-28 rounded-full px-5 sm:col-span-2 lg:col-span-1"
            />
            <Label className="sr-only" htmlFor="deity">
              {labels.deity}
            </Label>
            <Select id="deity" name="deity" value={filters.deity} onChange={(e) => update({ deity: e.target.value })} className="h-12 rounded-full px-5">
              <Options options={deityOptions} />
            </Select>
            <Label className="sr-only" htmlFor="region">
              {labels.region}
            </Label>
            <Select id="region" name="region" value={filters.region} onChange={(e) => update({ region: e.target.value })} className="h-12 rounded-full px-5">
              <Options options={regionOptions} />
            </Select>
          </form>
        </div>
      </header>

      <section className="pt-6 pb-20 lg:pb-28">
        <div className="page-container">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[15px] text-sand-700" aria-live="polite">
                {labels.resultCount}
              </p>
              {groupLabel && filters.group && (
                <button type="button" className="chip-dismiss" aria-label={`${labels.removeFilter}: ${groupLabel}`} onClick={() => update({ group: "" })}>
                  🛕 {groupLabel} ✕
                </button>
              )}
              {filters.q.trim() && (
                <button type="button" className="chip-dismiss" aria-label={`${labels.removeFilter}: ${filters.q.trim()}`} onClick={() => update({ q: "" })}>
                  🔍 “{filters.q.trim()}” ✕
                </button>
              )}
            </div>
            {aside}
          </div>
          <div aria-busy={isPending} className={cn("transition-opacity", isPending && "opacity-60")}>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

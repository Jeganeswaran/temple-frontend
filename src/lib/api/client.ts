/*
 * Server-side client for the OurTemples REST API.
 *
 * Every success response is wrapped as `{ success, message, data, meta }`; errors as
 * `{ success: false, message, code, errors }`. These helpers unwrap the envelope so callers
 * only see `data`. Responses go into the Next.js data cache for API_REVALIDATE_SECONDS and are
 * tagged with API_CACHE_TAG, so `revalidateTag(API_CACHE_TAG)` refreshes everything at once.
 */

/** e.g. http://127.0.0.1:8000/api/v1 — server-only, never sent to the browser */
export const API_BASE_URL = (process.env.API_BASE_URL ?? "http://127.0.0.1:8000/api/v1").replace(/\/+$/, "");
export const API_CACHE_TAG = "ourtemples-api";
const API_REVALIDATE_SECONDS = 300;
const REQUEST_TIMEOUT_MS = 10_000;
const PAGE_SIZE = 100;

type QueryValue = string | number | boolean | undefined | null;
export type Query = Readonly<Record<string, QueryValue>>;

interface Pagination {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
  next: string | null;
  previous: string | null;
}

interface SuccessEnvelope<T> {
  success: true;
  message: string;
  data: T;
  meta: { pagination?: Pagination };
}

interface ErrorEnvelope {
  success: false;
  message: string;
  code: string;
  errors: unknown;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly url?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function buildUrl(path: string, query?: Query): string {
  const url = new URL(`${API_BASE_URL}/${path.replace(/^\/+/, "")}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  return url.toString();
}

async function request<T>(url: string): Promise<SuccessEnvelope<T>> {
  let res: Response;
  try {
    res = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: API_REVALIDATE_SECONDS, tags: [API_CACHE_TAG] },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (cause) {
    throw new ApiError(`OurTemples API unreachable at ${url}: ${cause instanceof Error ? cause.message : String(cause)}`, 0, "network_error", url);
  }

  const body = (await res.json().catch(() => null)) as SuccessEnvelope<T> | ErrorEnvelope | null;
  if (!res.ok || !body || body.success !== true) {
    const error = body && body.success === false ? body : undefined;
    throw new ApiError(error?.message ?? `OurTemples API responded ${res.status}`, res.status, error?.code, url);
  }
  return body;
}

/** GET a single resource; `null` when the API answers 404 */
export async function apiGet<T>(path: string, query?: Query): Promise<T | null> {
  try {
    return (await request<T>(buildUrl(path, query))).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/** GET a list endpoint, following pagination until every item has been collected */
export async function apiList<T>(path: string, query?: Query): Promise<T[]> {
  const items: T[] = [];
  let next: string | null = buildUrl(path, { page_size: PAGE_SIZE, ...query });
  while (next) {
    const page: SuccessEnvelope<T[]> = await request<T[]>(next);
    items.push(...page.data);
    next = page.meta.pagination?.next ?? null;
  }
  return items;
}

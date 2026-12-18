import { notFound } from "next/navigation";

/** Any unmatched URL under a locale renders the localized not-found page (with site chrome) */
export default function CatchAll(): never {
  notFound();
}

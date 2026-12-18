import Link from "next/link";
import { routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { getDeities } from "../services/temple-repository";
import type { Deity } from "../types";

function DeityTile({ deity, i18n }: { deity: Deity; i18n: I18n }) {
  const { pick, t, locale } = i18n;
  const count = deity.templeCount;
  return (
    <Link className="group text-center" href={routes.temples(locale, { deity: deity.id })}>
      <div
        className="mx-auto grid aspect-square w-full max-w-28 place-items-center rounded-full border border-sand-200 bg-white text-3xl shadow-card transition duration-300 ease-soft group-hover:-translate-y-1 group-hover:border-saffron-300 group-hover:bg-saffron-50 group-hover:shadow-card-hover sm:text-4xl motion-reduce:group-hover:translate-y-0"
        aria-hidden="true"
      >
        {deity.icon}
      </div>
      <h3 className="mt-3 font-sans text-sm font-semibold wrap-break-word text-brand-900 sm:text-base">{pick(deity.label)}</h3>
      <small className="mt-0.5 block text-xs text-sand-600">{count ? `${count} ${t("featuredN")}` : t("soon")}</small>
    </Link>
  );
}

/** Circular deity tiles linking to the filtered directory */
export async function DeityGrid({ i18n }: { i18n: I18n }) {
  const deities = await getDeities();
  return (
    <div className="reveal grid grid-cols-4 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-8">
      {deities.map((deity) => (
        <DeityTile key={deity.id} deity={deity} i18n={i18n} />
      ))}
    </div>
  );
}

import Link from "next/link";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import { interpolate, type I18n } from "@/i18n/get-i18n";
import { getTempleGroups } from "../services/temple-repository";
import { getGroupCover } from "../services/temple-photos";
import type { TempleGroup } from "../types";
import { tintStyle } from "../utils/tint";

async function GroupTile({ group, i18n }: { group: TempleGroup; i18n: I18n }) {
  const { pick, t, locale } = i18n;
  const cover = await getGroupCover(group);
  const count = interpolate(group.members.length ? t("gCount") : t("gSoon"), { a: group.members.length, b: group.total });
  return (
    <Link
      href={routes.temples(locale, { group: group.id })}
      style={tintStyle(group.tint)}
      className="group tint-linear relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-card transition duration-300 ease-soft hover:-translate-y-1 hover:shadow-card-hover motion-reduce:hover:translate-y-0"
    >
      {cover && <FadeImage src={cover} alt="" sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="group-hover:scale-105 motion-reduce:group-hover:scale-100" />}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-975/90 via-brand-975/30 to-transparent to-65%" />
      <h3 className="relative font-sans text-base leading-snug font-bold sm:text-lg">{pick(group.name)}</h3>
      <span className="relative mt-1 text-sm text-gold-100">{count}</span>
    </Link>
  );
}

/** Sacred circuits: Jyotirlingas, Divya Desams, Char Dham… */
export async function GroupGrid({ i18n }: { i18n: I18n }) {
  const groups = await getTempleGroups();
  return (
    <div className="reveal grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {groups.map((group) => (
        <GroupTile key={group.id} group={group} i18n={i18n} />
      ))}
    </div>
  );
}

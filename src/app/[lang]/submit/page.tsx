import type { Metadata } from "next";
import { ToastForm } from "@/components/common/toast-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Input, Label, Options, Select, Textarea } from "@/components/ui/form-controls";
import { ANCHORS, routes } from "@/config/routes";
import { getDeities, getRegions } from "@/features/temples/services/temple-repository";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/submit">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/submit", title: t("submit"), description: t("subP") });
}

export default async function SubmitPage({ params }: PageProps<"/[lang]/submit">) {
  const locale = resolveLocale((await params).lang);
  const { t, pick } = getI18n(locale);
  const [deities, regions] = await Promise.all([getDeities(), getRegions()]);

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("add") }]} />}
        kicker={t("subK")}
        title={t("submit")}
        lede={t("subP")}
      />
      <section className="section bg-sand-100">
        <div className="page-container max-w-4xl">
          <ToastForm successMessage={t("subThanks")} className="surface reveal grid gap-5 p-6 sm:grid-cols-2 sm:p-10">
            <div className="sm:col-span-2">
              <Label htmlFor="submit-temple">{t("fTemple")}</Label>
              <Input id="submit-temple" name="temple" type="text" required />
            </div>
            <div>
              <Label htmlFor="submit-city">{t("fCity")}</Label>
              <Input id="submit-city" name="city" type="text" required />
            </div>
            <div>
              <Label htmlFor="submit-state">{t("fState")}</Label>
              <Input id="submit-state" name="state" type="text" required />
            </div>
            <div>
              <Label htmlFor="submit-deity">{t("deity")}</Label>
              <Select id="submit-deity" name="deity">
                <Options options={deities.map((d) => ({ value: d.id, label: `${d.icon} ${pick(d.label)}` }))} />
              </Select>
            </div>
            <div>
              <Label htmlFor="submit-region">{t("fltRegion")}</Label>
              <Select id="submit-region" name="region">
                <Options options={regions.map((r) => ({ value: r.id, label: pick(r.label) }))} />
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="submit-description">{t("fDesc")}</Label>
              <Textarea id="submit-description" name="description" rows={6} placeholder={t("fDescPh")} required />
            </div>
            <div className="scroll-mt-28 sm:col-span-2" id={ANCHORS.photos}>
              <Label htmlFor="submit-photos">{t("fPhotos")}</Label>
              <Input
                id="submit-photos"
                name="photos"
                type="file"
                accept="image/*"
                multiple
                className="cursor-pointer py-2.5 file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-saffron-50 file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-saffron-700"
              />
            </div>
            <h2 className="mt-4 border-t border-sand-200 pt-6 font-display text-2xl font-semibold text-brand-900 sm:col-span-2">{t("aboutYou")}</h2>
            <div>
              <Label htmlFor="submit-name">{t("formName")}</Label>
              <Input id="submit-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div>
              <Label htmlFor="submit-email">{t("email")}</Label>
              <Input id="submit-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="accent" size="lg">
                ＋ {t("submit")}
              </Button>
            </div>
          </ToastForm>
        </div>
      </section>
    </>
  );
}

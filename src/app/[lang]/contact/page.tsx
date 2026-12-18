import type { Metadata } from "next";
import { ToastForm } from "@/components/common/toast-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Input, Label, Options, Select, Textarea } from "@/components/ui/form-controls";
import { routes } from "@/config/routes";
import { CONTACT_EMAIL } from "@/config/site";
import type { DictionaryKey } from "@/i18n/dictionaries/en";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

const SUBJECTS: readonly DictionaryKey[] = ["subjGeneral", "subjCorr", "subjPartner", "subjOther"];
const FAQ: ReadonlyArray<readonly [question: DictionaryKey, answer: DictionaryKey]> = [
  ["q1", "a1"],
  ["q2", "a2"],
  ["q3", "a3"],
];

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/contact", title: t("contact"), description: t("cP") });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("contact") }]} />}
        kicker={t("cK")}
        title={t("cT")}
        lede={t("cP")}
      />
      <section className="section bg-sand-100">
        <div className="page-container grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <ToastForm successMessage={t("sent")} className="surface reveal grid content-start gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <Label htmlFor="contact-name">{t("formName")}</Label>
              <Input id="contact-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div>
              <Label htmlFor="contact-email">{t("email")}</Label>
              <Input id="contact-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="contact-subject">{t("formSubject")}</Label>
              <Select id="contact-subject" name="subject">
                <Options options={SUBJECTS.map((key) => ({ value: key, label: t(key) }))} />
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="contact-message">{t("formMsg")}</Label>
              <Textarea id="contact-message" name="message" rows={6} required />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="accent" size="lg">
                ✉️ {t("send")}
              </Button>
            </div>
          </ToastForm>

          <aside className="flex flex-col gap-6">
            <div className="surface reveal border-t-4 border-t-gold-400 p-6 sm:p-7">
              <h2 className="mb-2 font-display text-2xl font-semibold text-brand-900 sm:text-[28px]">{t("infoT")}</h2>
              <dl>
                <div className="flex gap-3.5 border-b border-sand-100 py-3.5">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-lg" aria-hidden="true">
                    ✉️
                  </div>
                  <div className="min-w-0">
                    <dt className="mb-0.5 block text-xs text-sand-600">{t("emailL")}</dt>
                    <dd>
                      <a className="text-sm font-semibold break-all text-brand-700 hover:text-saffron-700" href={`mailto:${CONTACT_EMAIL}`}>
                        {CONTACT_EMAIL}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3.5 py-3.5">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-lg" aria-hidden="true">
                    ⏱️
                  </div>
                  <div className="min-w-0">
                    <dt className="mb-0.5 block text-xs text-sand-600">{t("respL")}</dt>
                    <dd className="text-sm font-semibold text-brand-900">{t("respV")}</dd>
                  </div>
                </div>
              </dl>
            </div>
            <div className="surface reveal p-6 sm:p-7">
              <h2 className="mb-3 font-display text-2xl font-semibold text-brand-900 sm:text-[28px]">{t("faqT")}</h2>
              {FAQ.map(([question, answer]) => (
                <details key={question} className="faq group border-b border-sand-100 py-3 last:border-0">
                  <summary>{t(question)}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-sand-600">{t(answer)}</p>
                </details>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

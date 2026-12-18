"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { Mandala } from "@/components/icons";
import { Button, buttonClass } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { ERROR_COPY } from "@/i18n/error-copy";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const copy = ERROR_COPY[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <header className="page-hero flex min-h-[70svh] items-center text-center">
      <Mandala className="page-hero-mandala" />
      <div className="page-container relative z-10">
        <h1 className="heading-section mx-auto text-white">{copy.title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-sand-200">{copy.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={reset}>
            {copy.retry}
          </Button>
          <Link className={buttonClass({ variant: "ghost", size: "lg" })} href={routes.home(locale)}>
            ← {copy.home}
          </Link>
        </div>
      </div>
    </header>
  );
}

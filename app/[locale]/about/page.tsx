import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/about-page";
import { getLocalizedPath, isValidLocale, type Locale } from "@/lib/i18n";
import { getAboutPageContent } from "@/lib/marketing-pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const content = getAboutPageContent(locale as Locale);
  const canonical = `${getLocalizedPath(locale as Locale)}/about`;

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical,
      languages: {
        en: `${getLocalizedPath("en")}/about`,
        "pt-BR": `${getLocalizedPath("pt")}/about`,
      },
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: canonical,
      type: "profile",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
    },
  };
}

export default async function AboutRoutePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <AboutPage
      locale={locale as Locale}
      content={getAboutPageContent(locale as Locale)}
    />
  );
}

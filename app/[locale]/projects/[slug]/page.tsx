import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study-page";
import {
  caseStudySlugs,
  getCaseStudyContent,
  isValidCaseStudySlug,
  type CaseStudySlug,
} from "@/lib/case-studies";
import { getLocalizedPath, isValidLocale, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return [
    { locale: "en", slug: caseStudySlugs[0] },
    { locale: "en", slug: caseStudySlugs[1] },
    { locale: "en", slug: caseStudySlugs[2] },
    { locale: "pt", slug: caseStudySlugs[0] },
    { locale: "pt", slug: caseStudySlugs[1] },
    { locale: "pt", slug: caseStudySlugs[2] },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isValidLocale(locale) || !isValidCaseStudySlug(slug)) {
    return {};
  }

  const content = getCaseStudyContent(locale as Locale, slug as CaseStudySlug);
  const canonical = `${getLocalizedPath(locale as Locale)}/projects/${slug}`;

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical,
      languages: {
        en: `${getLocalizedPath("en")}/projects/${slug}`,
        "pt-BR": `${getLocalizedPath("pt")}/projects/${slug}`,
      },
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: canonical,
      type: "article",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
    },
  };
}

export default async function CaseStudyRoutePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale) || !isValidCaseStudySlug(slug)) {
    notFound();
  }

  return (
    <CaseStudyPage
      locale={locale as Locale}
      content={getCaseStudyContent(locale as Locale, slug as CaseStudySlug)}
    />
  );
}

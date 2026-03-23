import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesPage } from "@/components/services-page";
import { getLocalizedPath, isValidLocale, type Locale } from "@/lib/i18n";
import { getServicesIndexContent } from "@/lib/marketing-pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const content = getServicesIndexContent(locale as Locale);
  const canonical = `${getLocalizedPath(locale as Locale)}/services`;

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical,
      languages: {
        en: `${getLocalizedPath("en")}/services`,
        "pt-BR": `${getLocalizedPath("pt")}/services`,
      },
    },
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url: canonical,
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
    },
  };
}

export default async function ServicesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <ServicesPage
      locale={locale as Locale}
      content={getServicesIndexContent(locale as Locale)}
    />
  );
}

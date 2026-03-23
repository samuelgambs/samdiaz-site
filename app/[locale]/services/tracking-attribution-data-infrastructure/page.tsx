import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/service-page";
import { getLocalizedPath, isValidLocale, type Locale } from "@/lib/i18n";
import { getTrackingDataInfrastructureContent } from "@/lib/service-pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const content = getTrackingDataInfrastructureContent(locale as Locale);
  const canonical = `${getLocalizedPath(locale as Locale)}/services/tracking-attribution-data-infrastructure`;

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical,
      languages: {
        en: `${getLocalizedPath("en")}/services/tracking-attribution-data-infrastructure`,
        "pt-BR": `${getLocalizedPath("pt")}/services/tracking-attribution-data-infrastructure`,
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

export default async function TrackingInfrastructurePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <ServicePage
      locale={locale as Locale}
      content={getTrackingDataInfrastructureContent(locale as Locale)}
    />
  );
}

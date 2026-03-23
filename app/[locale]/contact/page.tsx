import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPage } from "@/components/contact-page";
import { getLocalizedPath, isValidLocale, type Locale } from "@/lib/i18n";
import { getContactPageContent } from "@/lib/marketing-pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const content = getContactPageContent(locale as Locale);
  const canonical = `${getLocalizedPath(locale as Locale)}/contact`;

  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical,
      languages: {
        en: `${getLocalizedPath("en")}/contact`,
        "pt-BR": `${getLocalizedPath("pt")}/contact`,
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

export default async function ContactRoutePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <ContactPage
      locale={locale as Locale}
      content={getContactPageContent(locale as Locale)}
    />
  );
}

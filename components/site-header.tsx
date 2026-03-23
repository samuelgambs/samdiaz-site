import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import type { Locale } from "@/lib/i18n";

type NavItem = {
  label: string;
  href: string;
};

function localizeHref(locale: Locale, href: string) {
  if (href.startsWith("#")) {
    return `/${locale}${href}`;
  }

  return `/${locale}${href}`;
}

export function SiteHeader({
  locale,
  nav,
  navAriaLabel,
  ctaLabel,
}: {
  locale: Locale;
  nav: NavItem[];
  navAriaLabel: string;
  ctaLabel: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[rgba(6,7,10,0.82)] backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-6 py-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link href={`/${locale}`} className="text-sm font-semibold uppercase tracking-[0.32em] text-white">
            Samuel Diaz
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <nav aria-label={navAriaLabel} className="flex items-center gap-8">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={localizeHref(locale, item.href)}
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher locale={locale} />
          </div>

          <div className="flex items-center gap-3">
            <div className="md:hidden">
              <LanguageSwitcher locale={locale} compact />
            </div>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(185,28,45,0.38)] bg-[rgba(185,28,45,0.12)] px-4 py-2 text-sm font-medium text-zinc-100 transition-all hover:border-[rgba(220,38,58,0.55)] hover:bg-[rgba(185,28,45,0.18)]"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <nav aria-label={navAriaLabel} className="mt-4 flex flex-wrap gap-3 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localizeHref(locale, item.href)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

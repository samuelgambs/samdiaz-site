"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/lib/i18n";

function switchLocale(pathname: string, targetLocale: Locale) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return `/${targetLocale}`;
  }

  if (locales.includes(segments[0] as Locale)) {
    segments[0] = targetLocale;
    return `/${segments.join("/")}`;
  }

  return `/${targetLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function LanguageSwitcher({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div
      className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1"
      aria-label="Language switcher"
    >
      {locales.map((targetLocale) => {
        const isActive = targetLocale === locale;

        return (
          <Link
            key={targetLocale}
            href={switchLocale(pathname, targetLocale)}
            hrefLang={targetLocale === "pt" ? "pt-BR" : "en"}
            className={`rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
              isActive ? "bg-white text-black" : "text-zinc-400 hover:text-white"
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            {compact ? targetLocale : localeLabels[targetLocale]}
          </Link>
        );
      })}
    </div>
  );
}

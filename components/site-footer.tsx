import Link from "next/link";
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

export function SiteFooter({
  locale,
  role,
  nav,
  navAriaLabel,
}: {
  locale: Locale;
  role: string;
  nav: NavItem[];
  navAriaLabel: string;
}) {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 text-sm text-zinc-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-medium text-zinc-200">Samuel Diaz</p>
          <p className="mt-1">{role}</p>
        </div>

        <nav aria-label={navAriaLabel} className="flex flex-wrap gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localizeHref(locale, item.href)}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

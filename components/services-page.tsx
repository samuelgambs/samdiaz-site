import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/i18n";
import type { ServicesIndexContent } from "@/lib/marketing-pages";

export function ServicesPage({
  locale,
  content,
}: {
  locale: Locale;
  content: ServicesIndexContent;
}) {
  return (
    <main className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(182,31,46,0.22),transparent_58%)]" />
      </div>

      <SiteHeader
        locale={locale}
        nav={[
          { label: locale === "pt" ? "Serviços" : "Services", href: "/services" },
          { label: locale === "pt" ? "Projetos" : "Projects", href: "/projects" },
          { label: locale === "pt" ? "Sobre" : "About", href: "/about" },
          { label: locale === "pt" ? "Contato" : "Contact", href: "/contact" },
        ]}
        navAriaLabel={locale === "pt" ? "Principal" : "Primary"}
        ctaLabel={locale === "pt" ? "Agendar uma Call" : "Schedule a Call"}
      />

      <section className="relative border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:px-8 md:pb-24 md:pt-20 lg:px-10">
          <p className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-zinc-300">
            {content.hero.eyebrow}
          </p>
          <h1 className="mt-8 max-w-5xl text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
            {content.hero.title}
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
            {content.hero.description}
          </p>
        </div>
      </section>

      <section className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            {content.services.map((service) => (
              <article
                key={service.title}
                className="rounded-[1.9rem] border border-white/10 bg-white/[0.03] p-8"
              >
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{service.description}</p>
                <Link
                  href={`/${locale}${service.href}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-red-200 transition-colors hover:text-white"
                >
                  {service.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter
        locale={locale}
        role={locale === "pt" ? "Engenheiro de Backend e IA" : "Backend & AI Engineer"}
        nav={[
          { label: locale === "pt" ? "Serviços" : "Services", href: "/services" },
          { label: locale === "pt" ? "Projetos" : "Projects", href: "/projects" },
          { label: locale === "pt" ? "Sobre" : "About", href: "/about" },
          { label: locale === "pt" ? "Contato" : "Contact", href: "/contact" },
        ]}
        navAriaLabel={locale === "pt" ? "Rodapé" : "Footer"}
      />
    </main>
  );
}

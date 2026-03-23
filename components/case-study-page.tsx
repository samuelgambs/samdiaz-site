import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { CaseStudyContent } from "@/lib/case-studies";
import type { Locale } from "@/lib/i18n";

function resolveHref(locale: Locale, href: string) {
  return href.startsWith("#") ? href : `/${locale}${href}`;
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        {children}
      </div>
    </section>
  );
}

export function CaseStudyPage({
  locale,
  content,
}: {
  locale: Locale;
  content: CaseStudyContent;
}) {
  const basePath = `/${locale}`;

  return (
    <main className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(182,31,46,0.22),transparent_58%)]" />
        <div className="absolute left-[-8rem] top-56 h-80 w-80 rounded-full bg-[rgba(145,24,36,0.14)] blur-3xl" />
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
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
            <Link href={basePath} className="transition-colors hover:text-white">
              Samuel Diaz
            </Link>
            <span>/</span>
            <Link href={`${basePath}/projects`} className="transition-colors hover:text-white">
              {content.breadcrumb.projectsLabel}
            </Link>
            <span>/</span>
            <span className="text-zinc-300">{content.breadcrumb.currentLabel}</span>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <div className="max-w-3xl">
              <p className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-zinc-300">
                {content.hero.eyebrow}
              </p>
              <h1 className="mt-8 text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
                {content.hero.title}
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                {content.hero.description}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-strong)]"
                >
                  {content.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`${basePath}/projects`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                >
                  {content.hero.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_32px_90px_rgba(0,0,0,0.38)]">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
                {content.overview.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{content.overview.summary}</p>
              <div className="mt-6 grid gap-4">
                {[
                  ["Category", content.overview.category],
                  ["Scope", content.overview.scope],
                  ["Best fit", content.overview.fit],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-black/20 px-4 py-5"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                      {locale === "pt"
                        ? label === "Category"
                          ? "Categoria"
                          : label === "Scope"
                            ? "Escopo"
                            : "Encaixe"
                        : label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-zinc-300">{value}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Section
        eyebrow={content.challenge.eyebrow}
        title={content.challenge.title}
        description={content.challenge.description}
      >
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <div className="grid gap-4">
            {content.challenge.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <span className="mt-2 h-2 w-2 rounded-full bg-red-400" />
                <p className="text-sm leading-7 text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow={content.approach.eyebrow}
        title={content.approach.title}
        description={content.approach.description}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {content.approach.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-7"
            >
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">
                {pillar.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{pillar.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={content.outcome.eyebrow}
        title={content.outcome.title}
        description={content.outcome.description}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {content.outcome.items.map((item, index) => (
            <article
              key={item}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                {locale === "pt" ? `Resultado 0${index + 1}` : `Outcome 0${index + 1}`}
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-300">{item}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={content.stack.eyebrow}
        title={content.stack.title}
        description={content.stack.description}
      >
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <div className="flex flex-wrap gap-3">
            {content.stack.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <section className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
              {content.relatedLinks.title}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {content.relatedLinks.links.map((link) => (
                <Link
                  key={link.label}
                  href={resolveHref(locale, link.href)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/20 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-[2rem] border border-[rgba(185,28,45,0.25)] bg-[linear-gradient(135deg,rgba(110,17,28,0.42),rgba(10,10,13,0.96),rgba(255,255,255,0.04))] px-8 py-12 sm:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-200/80">
              {content.finalCta.eyebrow}
            </p>
            <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
                  {content.finalCta.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-zinc-300">
                  {content.finalCta.description}
                </p>
              </div>
              <div className="flex flex-col items-start gap-4">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
                >
                  {content.finalCta.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="text-sm text-zinc-400">{content.finalCta.supportingText}</p>
              </div>
            </div>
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

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gauge } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/i18n";
import type { ServicePageContent } from "@/lib/service-pages";

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        {children}
      </div>
    </section>
  );
}

export function ServicePage({
  locale,
  content,
}: {
  locale: Locale;
  content: ServicePageContent;
}) {
  const basePath = `/${locale}`;

  return (
    <main className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(182,31,46,0.22),transparent_58%)]" />
        <div className="absolute right-[-7rem] top-28 h-72 w-72 rounded-full bg-[rgba(145,24,36,0.18)] blur-3xl" />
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
            <Link href={`${basePath}/services`} className="transition-colors hover:text-white">
              {content.breadcrumb.servicesLabel}
            </Link>
            <span>/</span>
            <span className="text-zinc-300">{content.breadcrumb.currentLabel}</span>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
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
                  href={`/${locale}/projects`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                >
                  {content.hero.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_32px_90px_rgba(0,0,0,0.38)]">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
                {locale === "pt" ? "Foco do serviço" : "Service focus"}
              </p>
              <div className="mt-6 grid gap-4">
                {content.hero.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/20 px-4 py-5"
                  >
                    <p className="text-sm font-medium text-zinc-200">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Section
        id="problems"
        eyebrow={content.problems.eyebrow}
        title={content.problems.title}
        description={content.problems.description}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {content.problems.items.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7"
            >
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="deliverables"
        eyebrow={content.deliverables.eyebrow}
        title={content.deliverables.title}
        description={content.deliverables.description}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {content.deliverables.items.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-7"
            >
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="use-cases"
        eyebrow={content.useCases.eyebrow}
        title={content.useCases.title}
        description={content.useCases.description}
      >
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {content.useCases.items.map((item) => (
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
        id="process"
        eyebrow={content.process.eyebrow}
        title={content.process.title}
        description={content.process.description}
      >
        <div className="grid gap-6 lg:grid-cols-4">
          {content.process.steps.map((step) => (
            <article
              key={step.step}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-zinc-100">
                  {step.step}
                </span>
                <Gauge className="h-5 w-5 text-zinc-500" />
              </div>
              <h2 className="mt-6 text-xl font-semibold tracking-[-0.04em] text-white">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{step.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="why-samuel"
        eyebrow={content.whySamuel.eyebrow}
        title={content.whySamuel.title}
        description={content.whySamuel.description}
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {content.whySamuel.items.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-6 text-sm font-medium text-zinc-200"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <section id="services-overview" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
              {content.relatedLinks.title}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {content.relatedLinks.links.map((link) => (
                <Link
                  key={link.label}
                  href={
                    link.href === "/projects"
                      ? `/${locale}/projects`
                      : link.href === "/services"
                        ? `/${locale}/services`
                        : `${basePath}${link.href}`
                  }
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

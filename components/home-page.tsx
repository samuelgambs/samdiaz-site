import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cloud,
  Database,
  Gauge,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getLocalizedPath, type HomeContent, type Locale } from "@/lib/i18n";

const serviceIcons = [Database, Gauge, Bot, Cloud] as const;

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

export function HomePage({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent;
}) {
  const trustPills =
    locale === "pt"
      ? ["MasterClass", "PayPal", "Python", "Tracking Server-Side"]
      : ["MasterClass", "PayPal", "Python", "Server-Side Tracking"];

  const focusAreas =
    locale === "pt"
      ? [
          {
            title: "Backend",
            description: "APIs, integrações, jobs assíncronos e serviços que precisam operar com confiança.",
          },
          {
            title: "Tracking & Dados",
            description: "Attribution, eventos server-side e infraestrutura de mensuração com mais clareza.",
          },
          {
            title: "Automação",
            description: "Workflows e sistemas operacionais desenhados para reduzir atrito e ganhar escala.",
          },
        ]
      : [
          {
            title: "Backend",
            description: "APIs, integrations, async jobs, and services that need reliable production behavior.",
          },
          {
            title: "Tracking & Data",
            description: "Attribution, server-side events, and measurement infrastructure with cleaner signal quality.",
          },
          {
            title: "Automation",
            description: "Operational workflows and backend systems designed to reduce drag and improve leverage.",
          },
        ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samuel Diaz",
    jobTitle: content.role,
    url: getLocalizedPath(locale),
    description: content.meta.description,
    knowsAbout: content.structuredData.knowsAbout,
  };

  return (
    <>
      <Script
        id={`samuel-diaz-schema-${locale}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(182,31,46,0.28),transparent_58%)]" />
          <div className="absolute right-[-9rem] top-24 h-80 w-80 rounded-full bg-[rgba(145,24,36,0.28)] blur-3xl" />
          <div className="absolute left-[-10rem] top-[32rem] h-72 w-72 rounded-full bg-[rgba(110,17,28,0.2)] blur-3xl" />
        </div>

        <SiteHeader
          locale={locale}
          nav={content.header.nav}
          navAriaLabel={content.header.navAriaLabel}
          ctaLabel={content.header.cta}
        />

        <section className="relative">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-20 sm:px-8 md:pb-28 md:pt-28 lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:pt-32">
            <div className="relative z-10 max-w-3xl">
              <p className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-zinc-300">
                {content.role}
              </p>

              <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-7xl">
                {content.hero.title}
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                {content.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {trustPills.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.24em] text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>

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

              <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
                {focusAreas.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                  >
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-500">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="relative">
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(185,28,45,0.2),transparent_58%)] blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_32px_100px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{content.heroPanel.title}</p>
                    <p className="mt-1 text-sm text-zinc-500">{content.heroPanel.subtitle}</p>
                  </div>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                    {content.heroPanel.badge}
                  </span>
                </div>

                <div className="mt-6 grid gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-zinc-200">
                        {content.heroPanel.metrics.platformLabel}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
                        {content.heroPanel.metrics.platformMetric}
                      </span>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-white/5">
                      <div className="h-2 w-[82%] rounded-full bg-gradient-to-r from-[rgba(88,12,24,1)] via-[rgba(185,28,45,1)] to-[rgba(248,113,113,1)]" />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {content.heroPanel.metrics.platformDescription}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {content.heroPanel.cards.map((card) => (
                      <div
                        key={card.eyebrow}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <p className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
                          {card.eyebrow}
                        </p>
                        <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">
                          {card.title}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-zinc-400">
                          {card.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-4">
                    <div className="grid grid-cols-3 gap-2">
                      {Array.from({ length: 18 }).map((_, index) => (
                        <div
                          key={index}
                          className={`h-10 rounded-xl border border-white/8 ${
                            index % 5 === 0 || index % 7 === 0
                              ? "bg-[rgba(127,29,29,0.32)]"
                              : "bg-white/[0.03]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section aria-label={content.credibility.ariaLabel} className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
            {content.credibility.items.map((item, index) => (
              <div
                key={item}
                className="rounded-2xl border border-white/8 bg-black/20 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                  {locale === "pt" ? `Sinal 0${index + 1}` : `Signal 0${index + 1}`}
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-200">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-8 sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-zinc-600">
              <span>{locale === "pt" ? "Experiência selecionada" : "Selected experience"}</span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {content.selectedExperience.items.map((item) => (
                <div
                  key={item.company}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.02] px-5 py-6"
                >
                  <p className="text-xl font-semibold tracking-[-0.04em] text-zinc-100 sm:text-2xl">
                    {item.company}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10">
          <div className="mx-auto grid max-w-6xl gap-4 px-6 py-8 sm:px-8 md:grid-cols-3 lg:px-10">
            {[
              locale === "pt"
                ? {
                    title: "Experiência enterprise",
                    description: "Ambientes com exigência alta de qualidade, release confidence e confiabilidade operacional.",
                  }
                : {
                    title: "Enterprise exposure",
                    description: "Environments with high expectations around release confidence, quality, and operational reliability.",
                  },
              locale === "pt"
                ? {
                    title: "Dados e mensuração",
                    description: "Experiência prática com tracking, attribution, payloads, QA de eventos e infraestrutura de dados.",
                  }
                : {
                    title: "Data and measurement",
                    description: "Hands-on work across tracking, attribution, payload validation, event QA, and measurement infrastructure.",
                  },
              locale === "pt"
                ? {
                    title: "Entrega em produção",
                    description: "Foco em sistemas que realmente precisam funcionar sob operação real, e não só em ambiente idealizado.",
                  }
                : {
                    title: "Production-first delivery",
                    description: "A strong fit for systems that need to behave reliably in real production conditions, not just ideal ones.",
                  },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-5"
              >
                <p className="text-sm font-medium text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-zinc-500">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <Section
          id="experience"
          eyebrow={content.selectedExperience.eyebrow}
          title={content.selectedExperience.title}
          description={content.selectedExperience.description}
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {content.selectedExperience.items.map((item) => (
              <article
                key={item.company}
                className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-7"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                  {item.company}
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
                  {item.role}
                </h2>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{item.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="services"
          eyebrow={content.services.eyebrow}
          title={content.services.title}
          description={content.services.description}
        >
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {content.services.items.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <article
                  key={service.title}
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(185,28,45,0.35)] hover:bg-white/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgba(185,28,45,0.24)] bg-[rgba(185,28,45,0.12)] text-red-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-white">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-zinc-400">{service.description}</p>
                  {service.href && service.cta ? (
                    <Link
                      href={`/${locale}${service.href}`}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-red-200 transition-colors hover:text-white"
                    >
                      {service.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        </Section>

        <Section
          id="projects"
          eyebrow={content.featuredProject.eyebrow}
          title={content.featuredProject.title}
          description={content.featuredProject.description}
        >
          <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(110,17,28,0.26),rgba(255,255,255,0.03),rgba(0,0,0,0.34))] shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              <div className="border-b border-white/10 p-8 lg:border-b-0 lg:border-r">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
                  {content.featuredProject.kicker}
                </p>
                <p className="mt-4 text-sm font-medium text-zinc-200">
                  {content.featuredProject.caseLabel}
                </p>
                <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.05em] text-white">
                  {content.featuredProject.caseTitle}
                </h2>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                  {content.featuredProject.columns.map((column, index) => (
                    <div key={column.title}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                        {locale === "pt" ? `Etapa 0${index + 1}` : `Stage 0${index + 1}`}
                      </p>
                      <p className="text-sm font-medium text-zinc-200">{column.title}</p>
                      <p className="mt-2 text-sm leading-7 text-zinc-400">{column.description}</p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/${locale}${content.featuredProject.href}`}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-red-200 transition-colors hover:text-white"
                >
                  {content.featuredProject.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${locale}/projects`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  {content.featuredProject.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="p-8">
                <div className="rounded-[1.5rem] border border-white/10 bg-black/30 p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
                    {content.featuredProject.snapshotTitle}
                  </p>
                  <div className="mt-6 space-y-4">
                    {content.featuredProject.snapshotItems.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4"
                      >
                        <span className="mt-2 h-2 w-2 rounded-full bg-red-400" />
                        <p className="text-sm leading-7 text-zinc-300">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Section>

        <Section
          id="why-work-with-me"
          eyebrow={content.differentiators.eyebrow}
          title={content.differentiators.title}
          description={content.differentiators.description}
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {content.differentiators.items.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-6 text-sm font-medium text-zinc-200"
              >
                {item}
              </div>
            ))}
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
          id="about"
          eyebrow={content.about.eyebrow}
          title={content.about.title}
          description={content.about.description}
        >
          <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-base leading-8 text-zinc-300">{content.about.bio}</p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-6">
              <div className="space-y-4 text-sm text-zinc-400">
                <div className="flex items-start gap-3">
                  <MessageSquare className="mt-1 h-4 w-4 text-red-300" />
                  <p>{content.about.points[0]}</p>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-4 w-4 text-red-300" />
                  <p>{content.about.points[1]}</p>
                </div>
              </div>

              <Link
                href={`/${locale}/about`}
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-red-200"
              >
                {content.about.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Section>

        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 pb-20 sm:px-8 lg:px-10">
            <div className="overflow-hidden rounded-[2rem] border border-[rgba(185,28,45,0.25)] bg-[linear-gradient(135deg,rgba(110,17,28,0.42),rgba(10,10,13,0.96),rgba(255,255,255,0.04))] px-8 py-12 sm:px-10">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-200/80">
                {content.contact.eyebrow}
              </p>

              <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
                    {content.contact.title}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-zinc-300">
                    {content.contact.description}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4">
                  <Link
                    href={`/${locale}/contact`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
                  >
                    {content.contact.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <p className="text-sm text-zinc-400">{content.contact.responseTime}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter
          locale={locale}
          role={content.role}
          nav={content.footer.nav}
          navAriaLabel={content.footer.navAriaLabel}
        />
      </main>
    </>
  );
}

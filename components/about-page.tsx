import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/i18n";
import type { AboutPageContent } from "@/lib/marketing-pages";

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

export function AboutPage({
  locale,
  content,
}: {
  locale: Locale;
  content: AboutPageContent;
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
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
            {content.hero.title}
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
            {content.hero.description}
          </p>
        </div>
      </section>

      <Section
        id="career"
        eyebrow={content.career.eyebrow}
        title={content.career.title}
        description={content.career.description}
      >
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {content.career.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-zinc-300">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="philosophy"
        eyebrow={content.philosophy.eyebrow}
        title={content.philosophy.title}
        description={content.philosophy.description}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {content.philosophy.items.map((item) => (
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
        id="fit"
        eyebrow={content.fit.eyebrow}
        title={content.fit.title}
        description={content.fit.description}
      >
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {content.fit.items.map((item) => (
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

      <section id="contact" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 pb-20 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-[2rem] border border-[rgba(185,28,45,0.25)] bg-[linear-gradient(135deg,rgba(110,17,28,0.42),rgba(10,10,13,0.96),rgba(255,255,255,0.04))] px-8 py-12 sm:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-red-200/80">
              {content.cta.eyebrow}
            </p>
            <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
                  {content.cta.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-zinc-300">
                  {content.cta.description}
                </p>
              </div>
              <div className="flex flex-col items-start gap-4">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
                >
                  {content.cta.button}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="text-sm text-zinc-400">{content.cta.microcopy}</p>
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

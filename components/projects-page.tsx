import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Locale } from "@/lib/i18n";
import type { ProjectsPageContent } from "@/lib/marketing-pages";

export function ProjectsPage({
  locale,
  content,
}: {
  locale: Locale;
  content: ProjectsPageContent;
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

          <div className="mt-10 flex flex-wrap gap-3">
            {(locale === "pt"
              ? ["Backend", "Tracking", "Automação", "Confiabilidade"]
              : ["Backend", "Tracking", "Automation", "Reliability"]
            ).map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.24em] text-zinc-400"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              {content.intro.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-zinc-400">
              {content.intro.description}
            </p>
          </div>

          <div className="grid gap-6">
            {content.projects.map((project, index) => (
              <article
                key={project.title}
                className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.22)]"
              >
                <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                      {locale === "pt" ? `Case 0${index + 1}` : `Case 0${index + 1}`}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
                      {project.category}
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
                      {project.title}
                    </h2>
                    <p className="mt-4 text-base leading-8 text-zinc-300">
                      {project.summary}
                    </p>
                    <Link
                      href={`/${locale}${project.href}`}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-white"
                    >
                      {project.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {[
                      ["Problem", project.problem],
                      ["Solution", project.solution],
                      ["Outcome", project.outcome],
                    ].map(([label, value], cardIndex) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-white/10 bg-black/20 p-5"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-600">
                          {locale === "pt" ? `Bloco 0${cardIndex + 1}` : `Block 0${cardIndex + 1}`}
                        </p>
                        <p className="text-sm font-medium text-zinc-200">
                          {locale === "pt"
                            ? label === "Problem"
                              ? "Problema"
                              : label === "Solution"
                                ? "Solução"
                                : "Resultado"
                            : label}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-zinc-400">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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

import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ContactForm } from "@/components/contact-form";
import type { Locale } from "@/lib/i18n";
import type { ContactPageContent } from "@/lib/marketing-pages";

export function ContactPage({
  locale,
  content,
}: {
  locale: Locale;
  content: ContactPageContent;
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

      <section className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500">
              {content.options.title}
            </p>
            <div className="mt-6 space-y-4">
              {content.options.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <p className="text-sm font-medium text-zinc-200">{item.label}</p>
                  {item.href ? (
                    <Link
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="mt-2 inline-flex text-base text-white transition-colors hover:text-red-200"
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <p className="mt-2 text-base text-white">{item.value}</p>
                  )}
                  <p className="mt-2 text-sm leading-7 text-zinc-500">{item.helper}</p>
                </div>
              ))}
            </div>
          </aside>

          <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8">
            <h2 className="text-3xl font-semibold tracking-[-0.05em] text-white">
              {content.form.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">
              {content.form.description}
            </p>

            <div className="mt-8">
              <ContactForm locale={locale} content={content.form} />
            </div>
          </section>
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

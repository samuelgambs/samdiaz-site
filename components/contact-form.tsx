"use client";

import { useState } from "react";
import type { ContactPageContent } from "@/lib/marketing-pages";

function encodeBody(values: Record<string, string>) {
  return Object.entries(values)
    .map(([key, value]) => `${key}: ${value || "-"}`)
    .join("\n");
}

export function ContactForm({
  locale,
  content,
}: {
  locale: "en" | "pt";
  content: ContactPageContent["form"];
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        const body = encodeBody({
          [content.fields.name]: String(data.get("name") || ""),
          [content.fields.email]: String(data.get("email") || ""),
          [content.fields.company]: String(data.get("company") || ""),
          [content.fields.projectType]: String(data.get("projectType") || ""),
          [content.fields.budget]: String(data.get("budget") || ""),
          [content.fields.timeline]: String(data.get("timeline") || ""),
          [content.fields.details]: String(data.get("details") || ""),
        });

        const subject =
          locale === "pt"
            ? "Novo contato pelo site - Samuel Diaz"
            : "New website inquiry - Samuel Diaz";

        window.location.href = `mailto:samuelcddo@gmail.com?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`;

        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-200">{content.fields.name}</span>
          <input
            name="name"
            required
            placeholder={content.placeholders.name}
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-red-400/50 focus:outline-none"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-200">{content.fields.email}</span>
          <input
            type="email"
            name="email"
            required
            placeholder={content.placeholders.email}
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-red-400/50 focus:outline-none"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-200">{content.fields.company}</span>
          <input
            name="company"
            placeholder={content.placeholders.company}
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-red-400/50 focus:outline-none"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-200">{content.fields.projectType}</span>
          <select
            name="projectType"
            defaultValue=""
            required
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-red-400/50 focus:outline-none"
          >
            <option value="" disabled>
              {content.placeholders.projectType}
            </option>
            {content.options.projectType.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-200">{content.fields.budget}</span>
          <select
            name="budget"
            defaultValue=""
            required
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-red-400/50 focus:outline-none"
          >
            <option value="" disabled>
              {content.placeholders.budget}
            </option>
            {content.options.budget.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-200">{content.fields.timeline}</span>
          <select
            name="timeline"
            defaultValue=""
            required
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-red-400/50 focus:outline-none"
          >
            <option value="" disabled>
              {content.placeholders.timeline}
            </option>
            {content.options.timeline.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-zinc-200">{content.fields.details}</span>
        <textarea
          name="details"
          required
          rows={7}
          placeholder={content.placeholders.details}
          className="rounded-[1.5rem] border border-white/10 bg-black/20 px-4 py-4 text-sm text-white placeholder:text-zinc-500 focus:border-red-400/50 focus:outline-none"
        />
      </label>

      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-strong)]"
        >
          {content.submit}
        </button>
        <p className="text-sm text-zinc-500">{content.microcopy}</p>
        {submitted ? <p className="text-sm text-emerald-300">{content.success}</p> : null}
      </div>
    </form>
  );
}

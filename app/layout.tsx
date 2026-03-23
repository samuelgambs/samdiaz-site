import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { defaultLocale } from "@/lib/i18n";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://samdiaz.com.br"),
  applicationName: "Samuel Diaz",
  title: {
    default: "Samuel Diaz | Backend, AI & Data Systems Engineer",
    template: "%s",
  },
  description:
    "Senior freelance engineer for backend systems, APIs, automation, tracking infrastructure, and data-heavy production systems.",
  keywords: [
    "Samuel Diaz",
    "Backend Engineer",
    "AI Engineer",
    "Python Backend Development",
    "Server-Side Tracking",
    "Automation Systems",
    "Cloud Reliability",
    "Platform Engineering",
  ],
  authors: [{ name: "Samuel Diaz" }],
  creator: "Samuel Diaz",
  publisher: "Samuel Diaz",
  alternates: {
    languages: {
      en: "https://samdiaz.com.br/en",
      "pt-BR": "https://samdiaz.com.br/pt",
      "x-default": "https://samdiaz.com.br/en",
    },
  },
  openGraph: {
    title: "Samuel Diaz | Backend, AI & Data Systems Engineer",
    description:
      "Senior freelance engineer for backend systems, APIs, automation, tracking infrastructure, and data-heavy production systems.",
    url: "https://samdiaz.com.br/en",
    siteName: "Samuel Diaz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Diaz | Backend, AI & Data Systems Engineer",
    description:
      "Senior freelance engineer for backend systems, APIs, automation, tracking infrastructure, and data-heavy production systems.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await headers()).get("x-locale") ?? defaultLocale;

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : "en"}
      className={`${manrope.variable} ${ibmPlexMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}

import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import "../globals.css"

import localFont from "next/font/local"
import { isLang, LANGS, META, type Lang } from "@/lib/i18n"

// Vendored so the production build does not depend on the Google Fonts API
// (next/font/google failed on Vercel with a loader TypeError).
// Nata Sans is the Argentina.dev typeface; the portfolio shares its design.
const nataSans = localFont({
  src: "../fonts/NataSans-latin.woff2",
  weight: "100 900",
  variable: "--font-nata-sans",
  display: "swap",
})

// Montserrat is the face of the Argentina.dev wordmark: it sets headings and the header.
const montserrat = localFont({
  src: "../fonts/Montserrat-latin.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
})

type LangParams = { params: Promise<{ lang: string }> }

// Two static pages, /en and /es; "/" shows one of them (see next.config.mjs).
export const dynamicParams = false
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const meta = META[lang]
  const other: Lang = lang === "en" ? "es" : "en"
  return {
    metadataBase: new URL("https://leocagli.com"),
    title: meta.title,
    description: meta.description,
    authors: [{ name: "Leonardo Cagliero", url: "https://github.com/leocagli" }],
    alternates: {
      canonical: meta.path,
      languages: { en: META.en.path, es: META.es.path, "x-default": META.en.path },
    },
    openGraph: {
      title: meta.title,
      description: meta.share,
      url: meta.path,
      siteName: "Leonardo Cagliero",
      images: [{ url: "/images/profile.jpeg", width: 800, height: 800, alt: "Leonardo Cagliero" }],
      locale: meta.locale,
      alternateLocale: META[other].locale,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.share,
      creator: "@leocagli",
      images: ["/images/profile.jpeg"],
    },
  }
}

export default async function RootLayout({ children, params }: Readonly<LangParams & { children: React.ReactNode }>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return (
    <html lang={lang} className="bg-[#0C1220] scroll-smooth">
      <body className={`${nataSans.variable} ${montserrat.variable} font-sans antialiased overflow-x-hidden`}>{children}</body>
    </html>
  )
}

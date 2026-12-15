import type React from "react"
import type { Metadata } from "next"

import "./globals.css"

import localFont from "next/font/local"

// Vendored so the production build does not depend on the Google Fonts API
// (next/font/google failed on Vercel with a loader TypeError).
// Nata Sans is the Argentina.dev typeface; the portfolio shares its design.
const nataSans = localFont({
  src: "./fonts/NataSans-latin.woff2",
  weight: "100 900",
  variable: "--font-nata-sans",
  display: "swap",
})

// Montserrat is the face of the Argentina.dev wordmark: it sets headings and the header.
const montserrat = localFont({
  src: "./fonts/Montserrat-latin.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://leocagli.com"),
  title: "Leonardo Cagliero | Product & Developer Relations",
  description:
    "Leonardo Cagliero. Product and Developer Relations across payments, games, and developer communities. Based in Argentina. Open to relocation.",
  authors: [{ name: "Leonardo Cagliero", url: "https://github.com/leocagli" }],
  openGraph: {
    title: "Leonardo Cagliero | Product & Developer Relations",
    description:
      "Product and Developer Relations across payments, games, and developer communities. Based in Argentina. Open to relocation.",
    url: "https://leocagli.com",
    siteName: "Leonardo Cagliero",
    images: [{ url: "/images/profile.jpeg", width: 800, height: 800, alt: "Leonardo Cagliero" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Leonardo Cagliero | Product & Developer Relations",
    description:
      "Product and Developer Relations across payments, games, and developer communities. Based in Argentina. Open to relocation.",
    creator: "@leocagli",
    images: ["/images/profile.jpeg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#0C1220] scroll-smooth">
      <body className={`${nataSans.variable} ${montserrat.variable} font-sans antialiased overflow-x-hidden`}>{children}</body>
    </html>
  )
}

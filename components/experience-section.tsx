"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

type Experience = {
  period: Text
  title: Text
  company: string
  description: Text
  color: string
  logo?: string
  href?: string
  linkLabel?: Text
}

const experiences: Experience[] = [
  {
    period: { en: "Present", es: "Actualidad" },
    title: { en: "Builder", es: "Desarrollador" },
    company: "BA Protege Plus",
    description: {
      en: "Current work with Innova Labs and LOTBA. Full story in Projects.",
      es: "Trabajo actual con Innova Labs y LOTBA. La historia completa está en Proyectos.",
    },
    color: "bg-[#10B981]",
    href: "#ba-protege-plus",
    linkLabel: { en: "See BA Protege Plus", es: "Ver BA Protege Plus" },
  },
  {
    period: { en: "Mar 2025 - Present", es: "Mar. 2025 - Actualidad" },
    title: { en: "Co-founder", es: "Cofundador" },
    company: "Cosmos Pay",
    description: { en: "Co-founder. Full story in Projects.", es: "Cofundador. La historia completa está en Proyectos." },
    color: "bg-[#FF6B7A]",
    logo: "/logos/cosmos-icon.jpeg",
    href: "#cosmos-pay",
    linkLabel: { en: "See Cosmos Pay", es: "Ver Cosmos Pay" },
  },
  {
    period: { en: "2026 - Present", es: "2026 - Actualidad" },
    title: { en: "Founder / Retail Multicategory Store", es: "Fundador / Comercio multirrubro" },
    company: "El Depo",
    description: {
      en: "Multicategory retail business in Jujuy focused on technology, gadgets, bazaar products, tools and office supplies.",
      es: "Comercio multirrubro en Jujuy: tecnología, gadgets, bazar, herramientas y artículos de oficina.",
    },
    color: "bg-[#10B981]",
  },
  {
    period: "2023 - 2024",
    title: { en: "Logistics Analyst / Supervisor", es: "Analista logístico / Supervisor" },
    company: "Food Packaging",
    description: {
      en: "Distribution route control, logistics reporting, KPI analysis and process optimization.",
      es: "Control de rutas de distribución, reportes logísticos, análisis de KPI y optimización de procesos.",
    },
    color: "bg-[#F5C451]",
  },
  {
    period: "2022 - 2023",
    title: { en: "Financial Analyst / Payments", es: "Analista financiero / Pagos" },
    company: "Congress Rental",
    description: {
      en: "Payment orders, tax withholdings, VAT, banking reconciliations, ERP systems and external audits.",
      es: "Órdenes de pago, retenciones impositivas, IVA, conciliaciones bancarias, sistemas ERP y auditorías externas.",
    },
    color: "bg-[#6366F1]",
  },
  {
    period: { en: "2017 - Present", es: "2017 - Actualidad" },
    title: { en: "Retail Business Owner", es: "Propietario de comercio minorista" },
    company: "Nature & Fitness",
    description: {
      en: "My own shop in Jujuy: retail operations, supplier coordination, customer-facing commerce and business administration.",
      es: "Comercio propio en Jujuy: operación diaria, relación con proveedores, atención al público y administración.",
    },
    color: "bg-[#EC4899]",
  },
]

export function ExperienceSection() {
  const [showAll, setShowAll] = useState(false)
  const { t } = useLang()

  return (
    <section id="experience" className="bg-transparent py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            className="text-white pt-0 md:pt-12 md:sticky md:top-12 self-start"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 md:mb-8 leading-[1.3] text-on-terrain">
              {t({ en: "Take a look at my experience", es: "Mirá mi experiencia" })}
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg">
              {t({
                en: "About 5 years of work experience in finance, payments and logistics, plus founding work in payments and retail.",
                es: "Unos 5 años de experiencia laboral en finanzas, pagos y logística, además de mis propios emprendimientos en pagos y comercio.",
              })}
            </p>
            <p className="text-white font-semibold text-base md:text-lg">
              {t({
                en: "Open to Product and Developer Relations roles.",
                es: "Abierto a puestos de Producto y Developer Relations.",
              })}
            </p>
          </motion.div>

          <div className="space-y-6">
            {(showAll ? experiences : experiences.slice(0, 3)).map((exp, index) => (
              <motion.div
                key={index}
                className="card-frame rounded-[16px] min-h-[220px] md:min-h-[240px] overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="card-glass rounded-[14px] h-full">
                <div className="flex items-center justify-between mb-4 md:mb-6 pt-6 md:pt-8 px-6 md:px-8">
                  <div className="text-base md:text-[22px] leading-tight md:leading-[34px] font-bold text-white">
                    {t(exp.period)}
                  </div>
                  {exp.logo ? (
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 shadow-lg overflow-hidden">
                      <img src={exp.logo} alt={t({ en: `${exp.company} logo`, es: `Logo de ${exp.company}` })} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div
                      className="bg-[#1A2740] w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#26324C] flex items-center justify-center"
                    >
                      <span className="text-white text-xs font-bold">{exp.company.slice(0, 2).toUpperCase()}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/15 mb-4 md:mb-6"></div>

                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  <h3 className="text-xl md:text-[24px] leading-tight md:leading-[32px] font-bold text-white mb-1">
                    {t(exp.title)}
                  </h3>
                  <p className="text-[#74ACDF] font-bold mb-2">{exp.company}</p>
                  <p className="text-slate-300 text-base md:text-[18px] leading-relaxed md:leading-[28px]">
                    {t(exp.description)}
                  </p>
                  {exp.href && (
                    <a
                      href={exp.href}
                      className="inline-flex items-center gap-1 text-[#74ACDF] font-semibold mt-3 text-sm md:text-base"
                    >
                      {t(exp.linkLabel ?? { en: "See project", es: "Ver proyecto" })}
                    </a>
                  )}
                </div>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-center mt-8">
              <button
                onClick={() => setShowAll(!showAll)}
                className="bg-[#F5C451] text-[#0C1220] hover:bg-[#FAD67E] font-semibold px-8 py-3 rounded-[10px] transition-all"
              >
                {showAll
                  ? t({ en: "Show less", es: "Ver menos" })
                  : t({ en: "See full history", es: "Ver toda mi trayectoria" })}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

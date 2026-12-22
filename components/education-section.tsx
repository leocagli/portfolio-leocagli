"use client"

import { BookOpen, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { useLang } from "@/components/lang"
import type { Text } from "@/lib/i18n"

type Education = {
  title: Text
  institution: Text
  period: Text
  status: Text
  inProgress: boolean
}

const education: Education[] = [
  {
    title: { en: "Bachelor's Degree in Business Administration", es: "Licenciatura en Administración de Empresas" },
    institution: "UCASAL",
    period: { en: "Mar 2018 - 2027", es: "Mar. 2018 - 2027" },
    status: { en: "45/49 courses completed", es: "45 de 49 materias aprobadas" },
    inProgress: true,
  },
  {
    title: "Machine Learning",
    institution: {
      en: "Talento Tech / Buenos Aires City Government",
      es: "Talento Tech / Gobierno de la Ciudad de Buenos Aires",
    },
    period: { en: "Completed July 2026", es: "Finalizado en julio de 2026" },
    status: {
      en: "Python, scikit-learn, model evaluation, data preprocessing, applied ML workflows",
      es: "Python, scikit-learn, evaluación de modelos, preprocesamiento de datos, flujos de ML aplicado",
    },
    inProgress: false,
  },
  {
    title: { en: "Back Office for Capital Markets", es: "Back Office para Mercado de Capitales" },
    institution: "Bolsa de Comercio de Buenos Aires",
    period: "",
    status: { en: "Completed", es: "Finalizado" },
    inProgress: false,
  },
  {
    title: { en: "Excel Advanced + Power BI + SQL", es: "Excel avanzado + Power BI + SQL" },
    institution: "BA Multiplica / UTN",
    period: "",
    status: { en: "Completed", es: "Finalizado" },
    inProgress: false,
  },
  {
    title: "Big Data",
    institution: "Gob.ar",
    period: "",
    status: { en: "Completed", es: "Finalizado" },
    inProgress: false,
  },
  {
    title: "Python",
    institution: "UTN",
    period: "",
    status: { en: "Completed", es: "Finalizado" },
    inProgress: false,
  },
  {
    title: "Ethereum Developer Pack",
    institution: "ETH Kipu / UCEMA / Ethereum Argentina",
    period: "",
    status: { en: "Completed", es: "Finalizado" },
    inProgress: false,
  },
  {
    title: "0 to dApp with Stellar + Rust",
    institution: { en: "Odisea Labs / Stellar ecosystem", es: "Odisea Labs / Ecosistema Stellar" },
    period: "",
    status: { en: "Completed", es: "Finalizado" },
    inProgress: false,
  },
]

export function EducationSection() {
  const [showAll, setShowAll] = useState(false)
  const { t } = useLang()

  return (
    <section id="education" className="bg-transparent py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4 text-on-terrain">
              {t({ en: "Education & certificates", es: "Formación y certificados" })}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAll ? education : education.slice(0, 3)).map((item, index) => (
              <motion.div
                key={index}
                className={`card-glass rounded-[14px] p-6 transition-all duration-300 ${item.inProgress ? "ring-1 ring-[#F5C451]" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 bg-[#1A2740] border border-[#26324C] rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    {item.inProgress ? (
                      <BookOpen className="w-6 h-6 text-white" />
                    ) : (
                      <CheckCircle className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">{t(item.title)}</h3>
                    <p className="text-[#74ACDF] font-semibold text-sm mb-1">{t(item.institution)}</p>
                    {item.period && <p className="text-slate-300 text-sm mb-2">{t(item.period)}</p>}
                    <span
                      className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${item.inProgress ? "bg-[#F5C451]/10 text-[#F5C451]" : "bg-[#74ACDF]/10 text-[#74ACDF]"}`}
                    >
                      {t(item.status)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-[#F5C451] text-[#0C1220] hover:bg-[#FAD67E] font-semibold px-8 py-3 rounded-[10px] transition-all"
            >
              {showAll
                ? t({ en: "Show less", es: "Ver menos" })
                : t({ en: "See all education", es: "Ver toda mi formación" })}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

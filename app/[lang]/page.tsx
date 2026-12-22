import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { LatestSection } from "@/components/latest-section"
import { ExperienceSection } from "@/components/experience-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { AwardsSection } from "@/components/awards-section"
import { TalksSection } from "@/components/talks-section"
import { EducationSection } from "@/components/education-section"
import { Footer } from "@/components/footer"
import { SkyBackground } from "@/components/sky-background"
import { LangProvider } from "@/components/lang"
import { isLang } from "@/lib/i18n"

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return (
    <LangProvider initial={isLang(lang) ? lang : "en"}>
      <SkyBackground />
      <main className="relative z-10 min-h-screen">
      <Navigation />
      <HeroSection />
      <div className="flow-root bg-[#0C1220]">
      <LatestSection />
      <ExperienceSection />
      <PortfolioSection />
      <AwardsSection />
      <TalksSection />
      <EducationSection />
      <Footer />
      </div>
    </main>
    </LangProvider>
  )
}

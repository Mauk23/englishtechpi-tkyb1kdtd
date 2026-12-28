import { useEffect } from 'react'
import { Hero } from '@/components/Hero'
import { LevelsProgression } from '@/components/LevelsProgression'
import { HowItWorks } from '@/components/HowItWorks'
import { Benefits } from '@/components/Benefits'
import { MaterialsIncluded } from '@/components/MaterialsIncluded'
import { Pricing } from '@/components/Pricing'
import { TargetAudience } from '@/components/TargetAudience'
import { Faq } from '@/components/Faq'
import { FinalCta } from '@/components/FinalCta'

export default function Index() {
  useEffect(() => {
    document.title = 'ENGLISHTECH.PI — Curso de Inglês Online'
  }, [])

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Levels Progression (A0 → C1) */}
      <LevelsProgression />

      {/* 3. Como Funciona */}
      <HowItWorks />

      {/* 4. Benefícios */}
      <Benefits />

      {/* 5. Materiais Inclusos */}
      <MaterialsIncluded />

      {/* 6. Preços / Investimento */}
      <Pricing />

      {/* 7. Para Quem É */}
      <TargetAudience />

      {/* 8. Perguntas Frequentes (FAQ) */}
      <Faq />

      {/* 9. Final CTA Banner */}
      <FinalCta />
    </div>
  )
}

import { Sparkles, Instagram } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'
import { INSTAGRAM_HANDLE, WHATSAPP_NUMBER_FORMATTED } from '@/lib/constants'

export function FinalCta() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-[#0A1F33] via-[#0F2B46] to-[#0A1F33] text-white overflow-hidden">
      {/* Decorative ambient glowing circles */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-[#FF6B4A]/20 to-[#FFC24B]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-10 w-96 h-96 rounded-full bg-[#25D366]/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Floating decorative speech bubbles */}
      <div
        className="hidden md:block pointer-events-none absolute top-12 left-12 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs text-white/80 shadow-lg motion-safe:animate-pulse"
        style={{ animationDuration: '6s' }}
        aria-hidden="true"
      >
        🗣️ "Ready to start?"
      </div>
      <div
        className="hidden md:block pointer-events-none absolute bottom-12 right-12 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs text-white/80 shadow-lg motion-safe:animate-pulse"
        style={{ animationDuration: '7s' }}
        aria-hidden="true"
      >
        ✨ "See you in class!"
      </div>

      <div className="max-w-[1150px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Vagas Abertas</span>
          </div>

          {/* Headline matching reference */}
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.18]">
            Sua primeira conversa em inglês está mais perto do que você imagina.
          </h2>

          {/* Subtext with Instagram handle */}
          <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            Fale direto com o professor e tire suas dúvidas sobre nível, horários e formato das
            aulas. Acompanhe também no Instagram{' '}
            <strong className="text-[#FFC24B] font-bold">{INSTAGRAM_HANDLE}</strong>.
          </p>

          {/* Large WhatsApp CTA with pulse */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppButton
              size="lg"
              withPulse
              withIcon
              className="w-full sm:w-auto text-base sm:text-lg"
            >
              Falar com o professor no WhatsApp
            </WhatsAppButton>
          </div>

          {/* Direct phone info & Instagram link */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
            <span className="flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#25D366]" aria-hidden="true" />
              WhatsApp: <strong className="text-white">{WHATSAPP_NUMBER_FORMATTED}</strong>
            </span>
            <span className="flex items-center gap-2 font-medium">
              <Instagram className="w-4 h-4 text-[#FF6B4A]" aria-hidden="true" />
              Instagram: <strong className="text-white">{INSTAGRAM_HANDLE}</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

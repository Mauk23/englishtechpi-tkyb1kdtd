import { CheckCircle2, ChevronDown, Clock, MessageSquare } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'
import logoUrl from '@/assets/logotextobranco2-6e484.png'

export function Hero() {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#niveis')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative min-h-dvh bg-gradient-to-b from-[#2E3192] via-[#1B2A5E] to-[#141B3D] text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden flex flex-col justify-between">
      {/* Animated drifting blurred ambient shapes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#E8402A]/20 blur-3xl motion-safe:animate-pulse"
        style={{ animationDuration: '8s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-20 w-[450px] h-[450px] rounded-full bg-[#F7941D]/20 blur-3xl motion-safe:animate-pulse"
        style={{ animationDuration: '10s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[500px] h-[500px] rounded-full bg-[#1B75BC]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-[1150px] mx-auto px-4 sm:px-6 w-full relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-bold text-white/95">
              <span
                className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"
                aria-hidden="true"
              />
              <span>VAGAS ABERTAS • CURSO DE INGLÊS ONLINE</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.12] tracking-tight text-white">
              Fale inglês de verdade,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8402A] via-[#F7941D] to-[#E8402A]">
                do zero ao avançado
              </span>
              , com aulas ao vivo do seu jeito
            </h1>

            {/* Subheadline matching reference */}
            <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl font-normal">
              Aulas individuais ou em pequenos grupos (2 a 5 pessoas), ao vivo pelo Google Meet, do
              nível A0/A1 (zero absoluto) até C1 (avançado), com foco em comunicação e aulas
              temáticas.
            </p>

            {/* CTA + Reassurance */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <WhatsAppButton size="lg" withPulse withIcon className="w-full sm:w-auto">
                Quero começar agora
              </WhatsAppButton>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-white/70">
                <span className="w-2 h-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                <span>Resposta em minutos pelo WhatsApp</span>
              </div>
            </div>

            {/* Reassurance pills */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs md:text-sm text-white/85">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                Ao vivo pelo Google Meet
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                Sem contrato de fidelidade
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                Pagamento via Pix
              </span>
            </div>

            {/* Key stats row matching reference */}
            <div className="pt-6 grid grid-cols-3 gap-3 sm:gap-6 border-t border-white/10">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white/10">
                <div className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-[#F7941D]">
                  A0 → C1
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 font-medium mt-0.5">
                  Do zero ao avançado
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white/10">
                <div className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-[#E8402A]">
                  2 a 5
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 font-medium mt-0.5">
                  Alunos por turma em grupo
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white/10">
                <div className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-[#25D366]">
                  7 dias
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 font-medium mt-0.5">
                  Suporte por WhatsApp
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official Logo */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Decorative glow behind the logo */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full bg-gradient-to-br from-[#E8402A]/25 via-[#F7941D]/20 to-[#1B75BC]/25 blur-3xl"
              aria-hidden="true"
            />

            {/* Big official logo */}
            <div className="relative z-10 w-full max-w-[380px] sm:max-w-[420px] rounded-3xl bg-white/5 border border-white/15 backdrop-blur-md shadow-2xl p-6 sm:p-8">
              <img
                src={logoUrl}
                alt="ENGLISHTECH.PI — logo oficial: globo com estrelas e o texto EnglishTechPI"
                width={1024}
                height={1024}
                fetchPriority="high"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Floating micro-card badge 1 */}
            <div className="hidden sm:flex absolute -bottom-5 -left-4 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#141B3D] border border-[#F7941D]/40 shadow-xl backdrop-blur-md">
              <div className="w-8 h-8 rounded-xl bg-[#F7941D]/20 flex items-center justify-center text-[#F7941D]">
                <Clock className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[10px] text-white/60 font-semibold uppercase tracking-wider">
                  Aulas no Meet
                </p>
                <p className="text-xs font-bold text-white">45 min ou 1 hora</p>
              </div>
            </div>

            {/* Floating micro-card badge 2 */}
            <div className="hidden sm:flex absolute -top-4 -right-4 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#141B3D] border border-[#25D366]/40 shadow-xl backdrop-blur-md">
              <MessageSquare className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span className="text-xs font-bold text-white">Suporte WhatsApp 7 dias</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bouncing scroll indicator */}
      <div className="mt-8 relative z-10 flex flex-col items-center justify-center text-center">
        <button
          type="button"
          onClick={scrollToNext}
          aria-label="Rolar para a seção Níveis"
          className="group inline-flex flex-col items-center text-white/60 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded-md p-1"
        >
          <span className="text-[11px] font-semibold tracking-wider uppercase mb-1">
            Conheça os níveis
          </span>
          <ChevronDown
            className="w-5 h-5 motion-safe:animate-bounce text-[#F7941D]"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  )
}

import {
  CheckCircle2,
  ChevronDown,
  Video,
  Users,
  Clock,
  ShieldCheck,
  Sparkles,
  MessageSquare,
} from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'

export function Hero() {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#niveis')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative min-h-dvh bg-gradient-to-b from-[#0A1F33] via-[#0F2B46] to-[#0A1F33] text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden flex flex-col justify-between">
      {/* Animated drifting blurred ambient shapes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FF6B4A]/15 blur-3xl motion-safe:animate-pulse"
        style={{ animationDuration: '8s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-20 w-[450px] h-[450px] rounded-full bg-[#FFC24B]/15 blur-3xl motion-safe:animate-pulse"
        style={{ animationDuration: '10s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[500px] h-[500px] rounded-full bg-[#25D366]/10 blur-3xl"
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B4A] via-[#FFC24B] to-[#FF6B4A]">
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
                <div className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-[#FFC24B]">
                  A0 → C1
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 font-medium mt-0.5">
                  Do zero ao avançado
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 sm:p-4 border border-white/10">
                <div className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-[#FF6B4A]">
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

          {/* Right Column: Hero Visual Illustration & Micro-Cards */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Visual Classroom Composition */}
            <div className="relative w-full max-w-[420px] aspect-[4/4.6] rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/15 p-6 backdrop-blur-md shadow-2xl flex flex-col justify-between overflow-hidden">
              {/* Subtle background grid / decorative glow */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#FF6B4A]/20 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#25D366]/20 blur-2xl"
                aria-hidden="true"
              />

              {/* Top bar simulating live Meet classroom */}
              <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                    <Video className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Google Meet Live</span>
                    <span className="text-[10px] text-white/60">English Immersion Session</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-[10px] font-bold text-red-300">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"
                    aria-hidden="true"
                  />
                  AO VIVO
                </span>
              </div>

              {/* Central Graphic: Animated Speech Bubble & Conversation Flow */}
              <div className="relative z-10 my-auto py-4 flex flex-col items-center text-center space-y-4">
                {/* Speech bubble 1 */}
                <div className="w-full bg-[#0F2B46]/90 border border-white/20 rounded-2xl p-3.5 shadow-lg text-left flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#FF6B4A] flex items-center justify-center text-white font-bold text-xs shrink-0">
                    You
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-white/70">Prática desde a 1ª aula:</p>
                    <p className="text-sm font-semibold text-white">
                      "I want to speak English fluently in my work and travels!"
                    </p>
                  </div>
                </div>

                {/* Speech bubble 2 */}
                <div className="w-full bg-gradient-to-r from-[#FF6B4A]/20 to-[#FFC24B]/20 border border-[#FFC24B]/30 rounded-2xl p-3.5 shadow-lg text-left flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#25D366] to-[#1FBD5A] flex items-center justify-center text-[#0A1F33] font-extrabold text-xs shrink-0">
                    ENG
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-[#FFC24B] font-semibold">
                      Teacher • Feedback ao vivo:
                    </p>
                    <p className="text-sm font-medium text-white/95">
                      "Awesome pronunciation! Let's build your next sentence together."
                    </p>
                  </div>
                </div>

                {/* Micro badges arc */}
                <div className="pt-2 flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold text-[#FFC24B] border border-white/10">
                    A0 Zero
                  </span>
                  <span className="text-white/40 self-center">→</span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold text-white border border-white/10">
                    B1 / B2
                  </span>
                  <span className="text-white/40 self-center">→</span>
                  <span className="px-3 py-1 rounded-full bg-[#25D366]/20 text-[11px] font-bold text-[#25D366] border border-[#25D366]/30">
                    C1 Avançado
                  </span>
                </div>
              </div>

              {/* Bottom Micro-cards */}
              <div className="relative z-10 grid grid-cols-2 gap-2 pt-3 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10">
                  <Users className="w-4 h-4 text-[#FFC24B] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-medium text-white/90">Turmas de 2 a 5</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-medium text-white/90">Sem Fidelidade</span>
                </div>
              </div>
            </div>

            {/* Floating micro-card badge 1 */}
            <div className="hidden sm:flex absolute -bottom-5 -left-4 z-20 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#0F2B46] border border-[#FF6B4A]/40 shadow-xl backdrop-blur-md">
              <div className="w-8 h-8 rounded-xl bg-[#FF6B4A]/20 flex items-center justify-center text-[#FF6B4A]">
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
            <div className="hidden sm:flex absolute -top-4 -right-4 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0F2B46] border border-[#25D366]/40 shadow-xl backdrop-blur-md">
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
            className="w-5 h-5 motion-safe:animate-bounce text-[#FFC24B]"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  )
}

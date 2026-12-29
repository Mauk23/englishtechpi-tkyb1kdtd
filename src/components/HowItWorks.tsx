import { UserCheck, Video, FileText, MessageCircleQuestion } from 'lucide-react'

interface Step {
  number: string
  title: string
  description: string
  icon: typeof UserCheck
  highlight: string
}

const STEPS: Step[] = [
  {
    number: '1',
    title: 'Escolha aula individual ou em grupo',
    description: 'Você decide o formato que combina com seu objetivo e seu bolso.',
    icon: UserCheck,
    highlight: 'Flexibilidade',
  },
  {
    number: '2',
    title: 'Aulas ao vivo pelo Google Meet',
    description: 'Individual: 45 min, 2x por semana. Grupo: 1 hora por aula.',
    icon: Video,
    highlight: 'Google Meet',
  },
  {
    number: '3',
    title: 'Material personalizado + PDF de apoio',
    description: 'Homework pelo app, sempre alinhado ao que você praticou na aula.',
    icon: FileText,
    highlight: 'PDF + App WHU',
  },
  {
    number: '4',
    title: 'Prática de fala desde a primeira aula',
    description: 'Suporte no WhatsApp 7 dias por semana para não travar entre as aulas.',
    icon: MessageCircleQuestion,
    highlight: '7 dias por semana',
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-white text-[#1A2B3C] scroll-mt-20">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A] text-xs font-extrabold uppercase tracking-wider">
            <span>Como funciona</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#1B2A5E] tracking-tight">
            Quatro passos para falar inglês com confiança
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Do primeiro contato à primeira conversa em inglês, o processo é simples e acompanhado de
            perto.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="group relative bg-[#FBF6EF] rounded-2xl p-6 border border-slate-200/70 hover:border-[#E8402A]/50 hover:shadow-lg transition-all duration-300 motion-safe:hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Step badge & icon */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-xl bg-[#1B2A5E] text-white font-heading font-extrabold text-lg flex items-center justify-center shadow-md group-hover:bg-[#E8402A] transition-colors">
                      {step.number}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#E8402A] shadow-sm">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E8402A] block mb-1">
                    {step.highlight}
                  </span>

                  <h3 className="font-heading font-bold text-lg text-[#1B2A5E] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#5C6E82] leading-relaxed">{step.description}</p>
                </div>

                {/* Connector dots hint for desktop */}
                {idx < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-0.5 border-t-2 border-dotted border-slate-300"
                    aria-hidden="true"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

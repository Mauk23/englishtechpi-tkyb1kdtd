import { Globe, Target, Gamepad2, Smartphone, MessageCircle } from 'lucide-react'

interface Benefit {
  title: string
  description: string
  icon: typeof Globe
  badge?: string
  accent: string
}

const BENEFITS: Benefit[] = [
  {
    title: 'Plataforma Ellii',
    description:
      'Acesso à plataforma americana Ellii com conteúdo personalizado conforme cada aula.',
    icon: Globe,
    badge: '🇺🇸 Conteúdo EUA',
    accent: 'from-blue-500/20 to-indigo-500/20 text-blue-600',
  },
  {
    title: 'Aulas sob medida',
    description:
      'Foco em fala e comunicação, adaptado a objetivos como viagem, trabalho e entrevistas.',
    icon: Target,
    badge: 'Personalizado',
    accent: 'from-[#FF6B4A]/20 to-[#FFC24B]/20 text-[#FF6B4A]',
  },
  {
    title: 'Atividades gamificadas no Quizlet',
    description: 'Prática divertida com jogos que fixam vocabulário sem parecer estudo chato.',
    icon: Gamepad2,
    badge: 'Gamificação',
    accent: 'from-purple-500/20 to-pink-500/20 text-purple-600',
  },
  {
    title: 'App WeHelpYou',
    description:
      'Material com aulas personalizadas e temáticas direto no celular, quando e onde quiser.',
    icon: Smartphone,
    badge: 'No celular',
    accent: 'from-emerald-500/20 to-teal-500/20 text-emerald-600',
  },
  {
    title: 'Suporte via WhatsApp',
    description:
      'Tire dúvidas e receba orientação 7 dias por semana, inclusive fora do horário de aula.',
    icon: MessageCircle,
    badge: '7 dias por semana',
    accent: 'from-[#25D366]/20 to-emerald-500/20 text-[#1FBD5A]',
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="py-20 md:py-28 bg-[#FBF6EF] text-[#1A2B3C] scroll-mt-20">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF6B4A]/10 text-[#FF6B4A] text-xs font-extrabold uppercase tracking-wider">
            <span>O que você recebe</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#0F2B46] tracking-tight">
            Tudo o que você precisa, em um só lugar
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Plataforma, atividades gamificadas, aulas temáticas e suporte para acelerar seu
            progresso.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon
            const isLast = idx === BENEFITS.length - 1
            return (
              <div
                key={item.title}
                className={`group bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#FF6B4A]/50 transition-all duration-300 motion-safe:hover:-translate-y-1.5 flex flex-col justify-between ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    {item.badge && (
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#0F2B46] mb-2.5 group-hover:text-[#FF6B4A] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#5C6E82] leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-[#0F2B46]">Incluso no curso</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

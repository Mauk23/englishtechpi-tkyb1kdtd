import { CheckCircle2, Users, User, Volume2, TrendingUp, Sparkles } from 'lucide-react'

interface AudienceItem {
  title: string
  subtitle: string
  description: string
  icon: typeof User
  tag: string
}

const AUDIENCE: AudienceItem[] = [
  {
    title: 'Iniciantes absolutos (A0/A1)',
    subtitle: 'Comece sem medo',
    description:
      'Nunca estudou inglês ou está começando do zero absoluto, em um ambiente seguro e sem julgamentos.',
    icon: User,
    tag: 'Zero Absoluto',
  },
  {
    title: 'Quem estudou mas nunca destravou a fala',
    subtitle: 'Supere o bloqueio',
    description:
      'Já conhece a gramática e entende textos, mas trava na hora de falar ou tem vergonha de se expressar.',
    icon: Volume2,
    tag: 'Destravar Conversa',
  },
  {
    title: 'Quem quer chegar ao B1, B2 ou C1',
    subtitle: 'Foco em objetivos',
    description:
      'Progride até níveis avançados com objetivos próprios: viagem internacional, trabalho, reuniões e entrevistas.',
    icon: TrendingUp,
    tag: 'Carreira & Viagem',
  },
]

export function TargetAudience() {
  return (
    <section className="py-20 md:py-28 bg-white text-[#1A2B3C]">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A] text-xs font-extrabold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Para quem é</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#1B2A5E] tracking-tight">
            Feito para quem quer destravar a fala
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Se você já sentiu o nó na garganta na hora de falar, esse método foi pensado para você.
          </p>
        </div>

        {/* 3 Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {AUDIENCE.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative bg-[#FBF6EF] rounded-3xl p-8 border border-slate-200/80 hover:border-[#E8402A]/50 hover:shadow-xl transition-all duration-300 motion-safe:hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#1B2A5E] text-white flex items-center justify-center shadow-md group-hover:bg-[#E8402A] transition-colors">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-white text-[#E8402A] border border-slate-200 shadow-sm">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl text-[#1B2A5E] mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs font-bold text-[#E8402A] uppercase tracking-wider mb-3">
                    {item.subtitle}
                  </p>

                  <p className="text-sm text-[#5C6E82] leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/70 flex items-center gap-2 text-xs font-semibold text-[#1B2A5E]">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>Método 100% focado em você</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { Compass } from 'lucide-react'

interface Level {
  code: string
  name: string
  subtitle: string
  description: string
  color: string
  accentBorder: string
  bgPill: string
}

const LEVELS: Level[] = [
  {
    code: 'A0',
    name: 'ZERO',
    subtitle: 'Zero absoluto',
    description: 'Primeiro contato com o idioma, alfabeto, números e cumprimentos básicos.',
    color: 'text-slate-800 dark:text-slate-100',
    accentBorder: 'hover:border-[#E8402A]',
    bgPill: 'bg-slate-200 text-slate-800',
  },
  {
    code: 'A1',
    name: 'BÁSICO',
    subtitle: 'Iniciante',
    description: 'Apresentar-se, falar de rotina, família, compras e frases do dia a dia.',
    color: 'text-slate-800 dark:text-slate-100',
    accentBorder: 'hover:border-[#F7941D]',
    bgPill: 'bg-orange-100 text-orange-900 border border-orange-300',
  },
  {
    code: 'A2',
    name: 'ELEMENTAR',
    subtitle: 'Comunicação simples',
    description: 'Expressar passado, fazer pedidos em viagens, conversas cotidianas curtas.',
    color: 'text-slate-800 dark:text-slate-100',
    accentBorder: 'hover:border-[#F7941D]',
    bgPill: 'bg-orange-100 text-orange-900 border border-orange-300',
  },
  {
    code: 'B1',
    name: 'INTERMEDIÁRIO',
    subtitle: 'Independência',
    description: 'Lidar com a maioria das situações de viagem, trabalho inicial e opiniões.',
    color: 'text-slate-800 dark:text-slate-100',
    accentBorder: 'hover:border-[#1B75BC]',
    bgPill: 'bg-blue-100 text-blue-900 border border-blue-300',
  },
  {
    code: 'B2',
    name: 'INTERM. ALTO',
    subtitle: 'Fluência operacional',
    description: 'Conversação espontânea sobre temas complexos, reuniões e debates.',
    color: 'text-slate-800 dark:text-slate-100',
    accentBorder: 'hover:border-[#1B75BC]',
    bgPill: 'bg-sky-100 text-sky-900 border border-sky-300',
  },
  {
    code: 'C1',
    name: 'AVANÇADO',
    subtitle: 'Domínio pleno',
    description:
      'Uso flexível e eficiente do inglês para fins acadêmicos e profissionais de alto nível.',
    color: 'text-slate-800 dark:text-slate-100',
    accentBorder: 'hover:border-[#25D366]',
    bgPill: 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold',
  },
]

export function LevelsProgression() {
  return (
    <section id="niveis" className="py-20 md:py-28 bg-[#FBF6EF] text-[#1A2B3C] scroll-mt-20">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A] text-xs font-extrabold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sua progressão</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#1B2A5E] tracking-tight">
            Do zero absoluto ao avançado
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Cada aluno começa no ponto exato em que está e avança no próprio ritmo.
          </p>
        </div>

        {/* Levels Grid / Staircase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative">
          {LEVELS.map((level, idx) => (
            <div
              key={level.code}
              className={`group relative bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 motion-safe:hover:-translate-y-1.5 flex flex-col justify-between ${level.accentBorder}`}
            >
              {/* Step indicator tag */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold tracking-wide ${level.bgPill}`}
                >
                  {level.code}
                </span>
                <span className="text-[10px] font-bold text-slate-400">Etapa {idx + 1}</span>
              </div>

              {/* Title & description */}
              <div className="space-y-2 mb-4">
                <h3 className="font-heading font-extrabold text-lg text-[#1B2A5E] group-hover:text-[#E8402A] transition-colors">
                  {level.name}
                </h3>
                <p className="text-xs font-semibold text-[#E8402A]">{level.subtitle}</p>
                <p className="text-xs text-[#5C6E82] leading-relaxed">{level.description}</p>
              </div>

              {/* Subtle bottom progress bar */}
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mt-auto">
                <div
                  className="bg-gradient-to-r from-[#E8402A] to-[#F7941D] h-full rounded-full transition-all duration-500"
                  style={{ width: `${((idx + 1) / LEVELS.length) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Note under the grid */}
        <div className="mt-10 text-center">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-medium text-[#5C6E82] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#25D366]" aria-hidden="true" />
            <span>
              Todos os níveis são atendidos com acompanhamento direto do professor e material sob
              medida.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

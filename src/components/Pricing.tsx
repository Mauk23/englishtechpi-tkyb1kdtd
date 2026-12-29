import { Check, Star, Zap, CreditCard, FileCheck2, Unlock } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'

export function Pricing() {
  return (
    <section id="precos" className="py-20 md:py-28 bg-[#FBF6EF] text-[#1A2B3C] scroll-mt-20">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A] text-xs font-extrabold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Investimento</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#1B2A5E] tracking-tight">
            Escolha o formato ideal para você
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Valores mensais, sem surpresas. Você pode mudar de formato quando quiser.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Card 1: Aula Individual */}
          <div className="bg-white rounded-3xl p-8 md:p-9 border-2 border-[#E8402A] shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative motion-safe:md:-translate-y-2">
            {/* Top Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#E8402A] to-[#F7941D] text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                Mais Escolhido • Acessível
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                  Individual
                </span>
                <span className="text-xs font-semibold text-[#E8402A]">Foco exclusivo</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl text-[#1B2A5E] mb-2">
                Aula individual
              </h3>
              <p className="text-sm text-[#5C6E82] mb-6">
                Atenção 100% no aluno, com ritmo totalmente personalizado.
              </p>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-slate-100">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-slate-500">R$</span>
                  <span className="font-heading font-extrabold text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#E8402A] to-[#F7941D]">
                    300
                  </span>
                  <span className="text-sm font-semibold text-slate-500">/mês</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Sem taxa de matrícula</p>
              </div>

              {/* Feature List */}
              <ul className="space-y-3.5 mb-8" role="list">
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>2 aulas semanais</strong> de <strong>45 minutos</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>45 minutos</strong> por aula
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Atenção <strong>100%</strong> no aluno
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Ritmo totalmente personalizado</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Material exclusivo + PDF de apoio</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Suporte no WhatsApp 7 dias por semana</span>
                </li>
              </ul>
            </div>

            <WhatsAppButton variant="primary" size="md" withPulse className="w-full">
              Quero aula individual
            </WhatsAppButton>
          </div>

          {/* Card 2: Aula em Grupo (Featured / Popular Option) */}
          <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
            {/* Top Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"></div>

            <div>
              <div className="flex items-center justify-between mb-4 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A]">
                  Turma Reduzida
                </span>
                <span className="text-xs font-semibold text-[#25D366]">Prática colaborativa</span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl text-[#1B2A5E] mb-2">
                Aula em grupo (2 a 5 pessoas)
              </h3>
              <p className="text-sm text-[#5C6E82] mb-6">
                Interação e prática entre colegas, com preço acessível.
              </p>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-slate-100">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-slate-500">R$</span>
                  <span className="font-heading font-extrabold text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#E8402A] to-[#F7941D]">
                    200
                  </span>
                  <span className="text-sm font-semibold text-slate-500">/mês</span>
                </div>
                <p className="text-xs text-[#E8402A] font-semibold mt-1">Ótimo custo-benefício</p>
              </div>

              {/* Feature List */}
              <ul className="space-y-3.5 mb-8" role="list">
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>2 aulas semanais</strong> de <strong>1 hora</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Turmas pequenas de <strong>2 a 5 alunos</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Prática de conversa com colegas</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Material + PDF de apoio incluídos</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#1A2B3C]">
                  <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Acesso à Ellii, Quizlet e app WeHelpYou</span>
                </li>
              </ul>
            </div>

            {/* Same spacing block as the individual card, so both buttons sit on the same line */}
            <div className="pt-4 pb-4">
              <WhatsAppButton variant="primary" size="md" withPulse className="w-full">
                Quero aula em grupo
              </WhatsAppButton>
            </div>
          </div>
        </div>

        {/* Reassurance line under the cards */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs sm:text-sm font-semibold text-[#5C6E82]">
          <span className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-[#1B2A5E]" aria-hidden="true" />
            Pagamento mensal via Pix
          </span>
          <span className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-[#1B2A5E]" aria-hidden="true" />
            Sem contrato de fidelidade
          </span>
          <span className="flex items-center gap-2">
            <Unlock className="w-4 h-4 text-[#1B2A5E]" aria-hidden="true" />
            Cancele quando quiser
          </span>
        </div>
      </div>
    </section>
  )
}

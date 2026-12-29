import { useState } from 'react'
import { ChevronDown, HelpCircle, MessageCircle, MessageCircleQuestion } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface FaqItem {
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso saber inglês para começar?',
    answer:
      'Não! Atendemos do zero absoluto, do nível A0/A1, sem nenhum pré-requisito. As aulas são conduzidas com paciência e método para que você se sinta seguro desde o primeiro minuto.',
  },
  {
    id: 'faq-2',
    question: 'Até que nível vou?',
    answer:
      'Do básico ao avançado: de A0/A1 até C1, no seu próprio ritmo. Se você já tem alguma base, fazemos um alinhamento inicial para você começar exatamente no nível adequado.',
  },
  {
    id: 'faq-3',
    question: 'Tem contrato de fidelidade?',
    answer:
      'Não. O pagamento é mensal via Pix, sem multa rescisória e sem fidelidade. Você continua porque vê resultado e pode cancelar quando quiser.',
  },
  {
    id: 'faq-4',
    question: 'Como são as aulas?',
    answer:
      'Ao vivo pelo Google Meet: na modalidade individual, são 45 minutos por aula (com atenção total no aluno); na modalidade em grupo (turmas pequenas de 2 a 5 pessoas), são 60 minutos por aula com foco em conversação ativa.',
  },
  {
    id: 'faq-5',
    question: 'Como pago?',
    answer:
      'A mensalidade é paga via Pix no início de cada mês, de forma simples, transparente e sem burocracia.',
  },
  {
    id: 'faq-6',
    question: 'Como potencializo meus resultados entre as aulas?',
    answer:
      'Cada aula vem com PDF de apoio e homework no app WHU (WeHelpYou), além de prática complementar na plataforma Ellii e no Quizlet, com atividades gamificadas no celular.',
  },
  {
    id: 'faq-7',
    question: 'Tenho suporte fora da aula?',
    answer:
      'Sim! Oferecemos suporte pelo WhatsApp 7 dias por semana para tirar dúvidas rápidas, revisar pronúncia e garantir que você não trave entre as aulas.',
  },
]

export function Faq() {
  const [openId, setOpenId] = useState<string | null>('faq-1')

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#FBF6EF] text-[#1A2B3C] scroll-mt-20">
      <div className="max-w-[850px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A] text-xs font-extrabold uppercase tracking-wider">
            <MessageCircleQuestion className="w-3.5 h-3.5" aria-hidden="true" />
            <span>FAQ</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#1B2A5E] tracking-tight">
            Tudo o que você precisa saber
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Respostas rápidas para você decidir com tranquilidade.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className={cn(
                  'rounded-2xl border transition-all duration-200 overflow-hidden',
                  isOpen
                    ? 'bg-white border-[#E8402A]/50 shadow-md ring-1 ring-[#E8402A]/20'
                    : 'bg-white/80 hover:bg-white border-slate-200 shadow-sm',
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-content`}
                    id={`${item.id}-trigger`}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-[#1B2A5E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] transition-colors"
                  >
                    <span>{item.question}</span>
                    <span
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300',
                        isOpen
                          ? 'bg-[#E8402A] text-white rotate-180'
                          : 'bg-slate-100 text-slate-500',
                      )}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`${item.id}-content`}
                  role="region"
                  aria-labelledby={`${item.id}-trigger`}
                  className={cn(
                    'grid transition-all duration-300 ease-in-out',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#5C6E82] leading-relaxed border-t border-slate-100">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* WhatsApp doubt helper */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h3 className="font-heading font-bold text-base text-[#1B2A5E]">
              Ainda ficou com alguma dúvida?
            </h3>
            <p className="text-xs sm:text-sm text-[#5C6E82]">
              Fale diretamente com o professor pelo WhatsApp e tire suas dúvidas em minutos.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tirar dúvidas no WhatsApp (abre em nova aba)"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-[#0A1F33] text-sm font-bold shadow-md hover:bg-[#1FBD5A] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Tirar dúvidas no WhatsApp</span>
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

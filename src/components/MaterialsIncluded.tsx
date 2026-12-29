import { FileCheck, Smartphone, Sparkles, BookOpen, Layers } from 'lucide-react'

export function MaterialsIncluded() {
  return (
    <section id="materiais" className="py-20 md:py-28 bg-white text-[#1A2B3C] scroll-mt-20">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8402A]/10 text-[#E8402A] text-xs font-extrabold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Material incluso</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#1B2A5E] tracking-tight">
            Você nunca sai da aula sem material
          </h2>
          <p className="text-base sm:text-lg text-[#5C6E82] leading-relaxed">
            Cada aula termina com um plano claro de prática para você continuar evoluindo sozinho.
          </p>
        </div>

        {/* Central visual showcase composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3 Feature Cards */}
          <div className="lg:col-span-7 space-y-5">
            {/* Item 1 */}
            <div className="p-6 rounded-2xl bg-[#FBF6EF] border border-slate-200/80 hover:border-[#E8402A]/40 transition-all duration-200 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E8402A] to-[#F7941D] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#E8402A]/20">
                <FileCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-bold text-lg text-[#1B2A5E]">PDF de apoio</h3>
                <p className="text-sm text-[#5C6E82] leading-relaxed">
                  Resumo detalhado da aula com vocabulário-chave, estruturas gramaticais aplicadas e
                  exemplos práticos para revisão a qualquer momento.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="p-6 rounded-2xl bg-[#FBF6EF] border border-slate-200/80 hover:border-[#E8402A]/40 transition-all duration-200 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#1B2A5E] text-white flex items-center justify-center shrink-0 shadow-md">
                <Smartphone className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-bold text-lg text-[#1B2A5E]">
                  Homework pelo app WHU
                </h3>
                <p className="text-sm text-[#5C6E82] leading-relaxed">
                  Atividades enviadas diretamente pelo aplicativo WeHelpYou para você praticar no
                  seu próprio ritmo, sem depender de horários fixos.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="p-6 rounded-2xl bg-[#FBF6EF] border border-slate-200/80 hover:border-[#E8402A]/40 transition-all duration-200 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#25D366] text-[#0A1F33] flex items-center justify-center shrink-0 shadow-md shadow-[#25D366]/20">
                <Sparkles className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-bold text-lg text-[#1B2A5E]">
                  Prática extra na Ellii e no Quizlet
                </h3>
                <p className="text-sm text-[#5C6E82] leading-relaxed">
                  Reforço contínuo com conteúdo norte-americano autêntico e jogos interativos de
                  vocabulário para fixação duradoura.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Stylized Study Kit Composition */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-gradient-to-br from-[#1B2A5E] to-[#141B3D] text-white rounded-3xl p-7 shadow-2xl border border-white/10 relative overflow-hidden">
              <div
                className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#F7941D]/20 blur-xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-[#F7941D]" aria-hidden="true" />
                  <span className="font-heading font-bold text-base text-white">
                    Kit Didático Digital
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30">
                  100% incluso
                </span>
              </div>

              {/* Sample Document Mock */}
              <div className="relative z-10 space-y-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15">
                  <div className="flex items-center justify-between text-xs text-white/70 mb-2">
                    <span className="font-mono text-[11px] text-[#F7941D]">
                      PDF_Lesson_Review.pdf
                    </span>
                    <span className="text-[10px] text-white/50">Atualizado</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2 w-3/4 bg-white/30 rounded" />
                    <div className="h-2 w-full bg-white/20 rounded" />
                    <div className="h-2 w-5/6 bg-white/20 rounded" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#F7941D] font-bold block mb-1">App WHU</span>
                    <span className="text-white/70 text-[11px]">
                      Flashcards & quizzes no celular
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[#25D366] font-bold block mb-1">Quizlet & Ellii</span>
                    <span className="text-white/70 text-[11px]">
                      Exercícios guiados com nativos
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#E8402A]/10 border border-[#E8402A]/30 text-xs text-[#F7941D] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0 text-[#F7941D]" aria-hidden="true" />
                  <span>Estudo guiado mesmo nos dias sem aula ao vivo.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Star, Quote } from 'lucide-react'
import { useInView } from '@/hooks/use-in-view'

interface Testimonial {
  name: string
  role: string
  city: string
  text: string
  initials: string
}

// DADOS DE EXEMPLO — substituir por depoimentos reais de alunos antes de publicar.
const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Maria S.',
    role: 'Aluna do nível B1',
    city: 'Teresina',
    text: 'Eu tinha vergonha de falar inglês. Em poucos meses as aulas me deram confiança para conversar com clientes estrangeiros.',
    initials: 'MS',
  },
  {
    name: 'João P.',
    role: 'Aluno do nível A2',
    city: 'Parnaíba',
    text: 'A flexibilidade de horário mudou tudo para mim. Estudo depois do trabalho, no celular, e nunca perco o ritmo.',
    initials: 'JP',
  },
  {
    name: 'Ana C.',
    role: 'Aluna do nível B2',
    city: 'Picos',
    text: 'Os professores são muito atenciosos e o material é divertido. Os jogos do Quizlet fixam o vocabulário sem esforço.',
    initials: 'AC',
  },
  {
    name: 'Lucas R.',
    role: 'Aluno do nível A1',
    city: 'Floriano',
    text: 'Comecei do zero e hoje consigo me apresentar e pedir informações em inglês. O suporte pelo WhatsApp ajuda muito.',
    initials: 'LR',
  },
  {
    name: 'Beatriz M.',
    role: 'Aluna do nível C1',
    city: 'Campo Maior',
    text: 'Usei o curso para preparar uma entrevista de emprego internacional e fui aprovada. Métodos claros e objetivos.',
    initials: 'BM',
  },
  {
    name: 'Pedro L.',
    role: 'Aluno do nível B1',
    city: 'Oeiras',
    text: 'Aulas personalizadas para a minha viagem. Saí do zero para uma conversa tranquila em inglês em menos de um ano.',
    initials: 'PL',
  },
]

function TestimonialCard({ item, index }: { item: Testimonial; index: number }) {
  const { ref, inView } = useInView<HTMLElement>(0.15)

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 120}ms` }}
      className={`group relative flex flex-col justify-between bg-white text-[#1A2B3C] rounded-3xl p-7 shadow-lg border border-white/10 hover:shadow-2xl transition-[opacity,transform,box-shadow] duration-700 ease-out motion-safe:hover:-translate-y-1.5 motion-safe:hover:duration-300 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 motion-safe:translate-y-10'
      }`}
    >
      <Quote
        className="absolute top-5 right-5 w-10 h-10 text-[#E8402A]/10 group-hover:text-[#E8402A]/20 transition-colors"
        aria-hidden="true"
      />

      <div>
        <div className="flex gap-1 mb-4" role="img" aria-label="Avaliação: 5 de 5 estrelas">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#F7941D] text-[#F7941D]" aria-hidden="true" />
          ))}
        </div>

        <p className="text-sm sm:text-base text-[#3D4F63] leading-relaxed">“{item.text}”</p>
      </div>

      <footer className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
        <div
          className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-[#E8402A] to-[#F7941D] text-white font-heading font-extrabold text-sm flex items-center justify-center shadow-md"
          aria-hidden="true"
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="font-heading font-bold text-[#1B2A5E] leading-tight">{item.name}</p>
          <p className="text-xs text-[#5C6E82]">
            {item.role} · {item.city}
          </p>
        </div>
      </footer>
    </article>
  )
}

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative py-20 md:py-28 bg-gradient-to-b from-[#1B2A5E] to-[#141B3D] text-white scroll-mt-20 overflow-hidden"
    >
      {/* Brilho decorativo nas cores da logo */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#E8402A]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#1B75BC]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1150px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#F7941D] text-xs font-extrabold uppercase tracking-wider border border-white/10">
            <Star className="w-3.5 h-3.5 fill-[#F7941D]" aria-hidden="true" />
            <span>Depoimentos</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight">
            Quem já destravou a fala com a gente
          </h2>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">
            Histórias de alunos que saíram do zero e hoje se comunicam com confiança em inglês.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <TestimonialCard key={item.name} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

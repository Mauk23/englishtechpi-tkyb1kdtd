import { MessageCircle, Instagram } from 'lucide-react'
import {
  NAV_ITEMS,
  WHATSAPP_URL,
  WHATSAPP_NUMBER_FORMATTED,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from '@/lib/constants'
import logoUrl from '@/assets/logotextobranco2-6e484.png'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <footer className="bg-[#141B3D] text-white/80 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-[1150px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={logoUrl}
                alt="ENGLISHTECH.PI — logo oficial: globo com estrelas e o texto EnglishTechPI"
                width={120}
                height={120}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Fale inglês de verdade, do zero ao avançado, com aulas ao vivo pelo Google Meet
              adaptadas ao seu objetivo e ritmo.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-white/60">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                Vagas Abertas
              </span>
              <span>Individual & Grupo</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-heading font-bold text-white text-base">Navegação Rápida</h3>
            <nav aria-label="Rodapé" className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded-sm inline-block"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact info & WhatsApp CTA */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading font-bold text-white text-base">Contato & Matrícula</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Tire dúvidas diretamente com o professor pelo WhatsApp ou conheça o dia a dia das
              aulas no Instagram.
            </p>
            <div className="pt-2 space-y-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Conversar no WhatsApp no número ${WHATSAPP_NUMBER_FORMATTED} (abre em nova aba)`}
                className="inline-flex items-center gap-2.5 text-sm font-bold text-[#25D366] hover:text-[#1FBD5A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {WHATSAPP_NUMBER_FORMATTED}</span>
                <span className="sr-only">(abre em nova aba)</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Instagram className="w-4 h-4 text-[#F7941D] shrink-0" aria-hidden="true" />
                <span>
                  Instagram:{' '}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${INSTAGRAM_HANDLE} (abre em nova aba)`}
                    className="text-white font-semibold hover:text-[#F7941D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D] rounded-sm underline-offset-2 hover:underline"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                  <span className="sr-only">(abre em nova aba)</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {currentYear} ENGLISHTECH.PI — Todos os direitos reservados.</p>
          <p className="flex items-center gap-3">
            <span>Aulas ao vivo pelo Google Meet</span>
            <span>•</span>
            <span>Pix sem fidelidade</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

import { useState, useEffect } from 'react'
import { Menu, X, Sparkles, MessageCircle } from 'lucide-react'
import { NAV_ITEMS, WHATSAPP_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      setMobileMenuOpen(false)
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-[#0F2B46]/90 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/10 py-3'
            : 'bg-transparent py-5',
        )}
      >
        <div className="max-w-[1150px] mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            aria-label="ENGLISHTECH.PI — Voltar ao topo"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded-md p-1 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B4A] to-[#FFC24B] flex items-center justify-center text-white shadow-md shadow-[#FF6B4A]/25 transition-transform group-hover:scale-105">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center">
                ENGLISHTECH<span className="text-[#FF6B4A]">.PI</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase text-white/70 font-semibold -mt-1">
                Aulas de Inglês Online
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-semibold text-white/80 hover:text-white transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#FF6B4A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fale Conosco pelo WhatsApp (abre em nova aba)"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-[#0A1F33] font-bold text-xs sm:text-sm shadow-[0_4px_14px_rgba(37,211,102,0.35)] hover:bg-[#1FBD5A] hover:shadow-[0_6px_18px_rgba(37,211,102,0.45)] transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Fale Conosco</span>
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            aria-label="Abrir menu de navegação"
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        className={cn(
          'fixed inset-0 z-50 lg:hidden transition-all duration-300',
          mobileMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible',
        )}
      >
        {/* Backdrop */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Fechar menu"
          onClick={() => setMobileMenuOpen(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setMobileMenuOpen(false)
            }
          }}
          className={cn(
            'absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 cursor-pointer',
            mobileMenuOpen ? 'opacity-100' : 'opacity-0',
          )}
        />
        {/* Drawer Panel */}
        <div
          className={cn(
            'absolute top-0 right-0 bottom-0 w-[82%] max-w-[340px] bg-[#0A1F33] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out',
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B4A] to-[#FFC24B] flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="font-heading font-extrabold text-base tracking-tight text-white">
                  ENGLISHTECH<span className="text-[#FF6B4A]">.PI</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Nav Links */}
            <nav aria-label="Navegação mobile" className="flex flex-col gap-2 py-6">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                  className="px-3 py-2.5 rounded-lg text-base font-semibold text-white/90 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Começar Agora pelo WhatsApp (abre em nova aba)"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#25D366] text-[#0A1F33] font-extrabold text-sm shadow-[0_4px_16px_rgba(37,211,102,0.35)] hover:bg-[#1FBD5A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Começar no WhatsApp</span>
              <span className="sr-only">(abre em nova aba)</span>
            </a>
            <p className="text-center text-xs text-white/50">Resposta em minutos pelo WhatsApp</p>
          </div>
        </div>
      </div>
    </>
  )
}

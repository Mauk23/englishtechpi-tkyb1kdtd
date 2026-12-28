import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export default function Layout() {
  const mainRef = useRef<HTMLElement>(null)

  return (
    <div className="flex flex-col min-h-dvh bg-[#FBF6EF] text-[#1A2B3C] font-sans selection:bg-[#FF6B4A]/20 selection:text-[#0F2B46]">
      {/* Skip to content link for accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:text-[#0F2B46] focus:px-4 focus:py-2 focus:ring-2 focus:ring-[#25D366] focus:shadow-lg font-bold"
      >
        Pular para o conteúdo principal
      </a>

      {/* Global Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  )
}

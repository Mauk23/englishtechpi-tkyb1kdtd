import { ArrowRight, MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface WhatsAppButtonProps {
  children?: React.ReactNode
  variant?: 'primary' | 'secondary' | 'navbar' | 'subtle'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  withPulse?: boolean
  withIcon?: boolean
  ariaLabel?: string
}

export function WhatsAppButton({
  children = 'Falar no WhatsApp',
  variant = 'primary',
  size = 'md',
  className,
  withPulse = false,
  withIcon = true,
  ariaLabel,
}: WhatsAppButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs md:text-sm font-semibold gap-1.5',
    md: 'px-6 py-3 text-sm md:text-base font-bold gap-2',
    lg: 'px-8 py-4 text-base md:text-lg font-extrabold gap-2.5',
  }[size]

  const variantClasses = {
    primary:
      'bg-[#25D366] text-[#0A1F33] hover:bg-[#1FBD5A] shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.45)]',
    secondary:
      'bg-gradient-to-r from-[#E8402A] to-[#F7941D] text-white hover:from-[#D63520] hover:to-[#E08410] shadow-[0_8px_24px_rgba(232,64,42,0.35)]',
    navbar:
      'bg-[#25D366] text-[#0A1F33] hover:bg-[#1FBD5A] shadow-[0_4px_16px_rgba(37,211,102,0.3)]',
    subtle: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
  }[variant]

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        ariaLabel ||
        (typeof children === 'string'
          ? `${children} (abre em nova aba no WhatsApp)`
          : 'Falar no WhatsApp (abre em nova aba)')
      }
      className={cn(
        'group relative inline-flex items-center justify-center rounded-full transition-all duration-200 active:scale-95 motion-safe:hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
        sizeClasses,
        variantClasses,
        className,
      )}
    >
      {withPulse && (
        <span
          className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/40 motion-safe:animate-ping opacity-60"
          aria-hidden="true"
        />
      )}
      {withIcon && (
        <MessageCircle
          className="h-4 w-4 md:h-5 md:w-5 shrink-0 transition-transform group-hover:scale-110"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
      <ArrowRight
        className="h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  )
}

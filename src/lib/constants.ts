/**
 * WhatsApp and Course Constants
 * Defined once for the entire application to guarantee single-source of truth.
 */
export const WHATSAPP_NUMBER = '5586995418732'
export const WHATSAPP_NUMBER_FORMATTED = '(86) 99541-8732'
export const WHATSAPP_MESSAGE = 'Olá! Quero saber mais sobre as aulas de inglês do ENGLISHTECH.PI'
export const INSTAGRAM_HANDLE = '@ENGLISHTECHPI'
export const INSTAGRAM_URL = 'https://www.instagram.com/englishtechpi/'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

export interface NavItem {
  label: string
  href: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Níveis', href: '#niveis' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Materiais', href: '#materiais' },
  { label: 'Preços', href: '#precos' },
  { label: 'FAQ', href: '#faq' },
]

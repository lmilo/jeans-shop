import { describe, expect, it } from 'vitest'
import {
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER,
  buildWhatsAppLink,
} from './links'

describe('buildWhatsAppLink', () => {
  it('usa el número de ejemplo y el mensaje por defecto', () => {
    expect(buildWhatsAppLink()).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`,
    )
  })

  it('codifica tildes, espacios y símbolos del mensaje', () => {
    const url = buildWhatsAppLink('¿Tienen talla 28 & 30?')
    expect(url).toContain('?text=%C2%BFTienen%20talla%2028%20%26%2030%3F')
    expect(new URL(url).searchParams.get('text')).toBe('¿Tienen talla 28 & 30?')
  })

  it('permite otro número', () => {
    expect(buildWhatsAppLink('hola', '573111111111')).toBe(
      'https://wa.me/573111111111?text=hola',
    )
  })
})

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renderiza las secciones principales', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/indigo atelier/i)
    expect(document.getElementById('estilos')).toBeInTheDocument()
    expect(document.getElementById('ubicacion')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /nuestra tienda/i })).toBeInTheDocument()
  })

  it('todas las imágenes son locales y tienen alt', () => {
    render(<App />)
    const imgs = screen.getAllByRole('img')
    expect(imgs.length).toBeGreaterThanOrEqual(5)
    for (const img of imgs) {
      expect(img.getAttribute('src')).toMatch(/^\/img\/.+\.webp$/)
      expect(img.getAttribute('alt')).toBeTruthy()
    }
  })

  it('los CTA de WhatsApp arman el mensaje con el número de ejemplo', () => {
    render(<App />)
    const links = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href')?.startsWith('https://wa.me/'))
    expect(links.length).toBeGreaterThanOrEqual(3)
    for (const a of links) {
      expect(a.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/573000000000\?text=.+/)
    }
  })
})

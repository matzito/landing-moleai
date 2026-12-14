'use client'

import { useEffect, useState } from 'react'
import LogoMark from './LogoMark'

const links = [
  { label: 'Proyectos', href: '/#proyectos' },
  { label: 'Soluciones', href: '/#soluciones' },
  { label: 'Cómo trabajamos', href: '/#proceso' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('navigation-toggle')?.focus()
      }
    }
    if (menuOpen) document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-900/10 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-6">
        <a href="/" className="flex shrink-0 items-center gap-2.5 text-zinc-900" aria-label="Mole Engineering, inicio">
          <LogoMark size={30} />
          <span className="text-base font-semibold tracking-tight">Mole <span className="font-normal">Engineering</span></span>
        </a>
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {links.map(link => <a key={link.href} href={link.href} className="text-sm text-zinc-600 hover:text-zinc-900">{link.label}</a>)}
        </nav>
        <a href="/#contact" className="btn-persimmon hidden rounded-full px-5 py-3 text-sm font-semibold md:inline-flex">Hablemos <span className="ml-4" aria-hidden="true">↗</span></a>
        <button id="navigation-toggle" type="button" className="rounded-full border border-zinc-400 px-4 py-2 text-sm text-zinc-800 md:hidden" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(value => !value)}>
          {menuOpen ? 'Cerrar' : 'Menú'}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Navegación móvil" className="flex flex-col gap-1 border-t border-zinc-300 bg-background px-6 py-5 md:hidden">
          {[...links, { label: 'Hablemos de tu proyecto', href: '/#contact' }].map(link => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-lg px-2 py-3 text-base text-zinc-800 hover:bg-white">{link.label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}

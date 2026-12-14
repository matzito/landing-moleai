import LogoMark from './LogoMark'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-300 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <a href="/" className="flex items-center gap-3 text-sm font-semibold text-zinc-800"><LogoMark size={26} />Mole Engineering</a>
        <nav aria-label="Navegación al pie" className="flex flex-wrap gap-5 text-xs text-zinc-600">
          <a href="/#proyectos" className="hover:underline">Proyectos</a>
          <a href="/#soluciones" className="hover:underline">Soluciones</a>
          <a href="/#proceso" className="hover:underline">Cómo trabajamos</a>
          <a href="/#contact" className="hover:underline">Contacto</a>
        </nav>
        <p className="text-xs text-zinc-500">© {new Date().getFullYear()} Mole Engineering</p>
      </div>
    </footer>
  )
}

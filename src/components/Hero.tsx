import HumanAnimation from './HumanAnimation'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
            <span className="h-2 w-2 rounded-full bg-persimmon" />Mole Engineering · Monterrey, México
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] text-zinc-900 sm:text-6xl xl:text-7xl">
            Grandes ideas.<br />Ingeniería humana.<br /><span className="text-teal-brand">Impacto real.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-zinc-600">
            Detrás de cada gran proyecto hay personas que quieren cambiar algo. Construimos el software que las ayuda a lograrlo.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-600">
            Aplicaciones, sistemas conectados e inteligencia artificial cuando aporta valor. De la primera conversación a una solución en operación.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn-persimmon rounded-full px-7 py-4 text-sm font-semibold">Hablemos de tu proyecto <span aria-hidden="true">↗</span></a>
            <a href="#proyectos" className="rounded-full border border-zinc-400 px-7 py-4 text-sm font-semibold text-zinc-800 transition hover:bg-white">Ver proyectos <span aria-hidden="true">↓</span></a>
          </div>
          <a href="/proyectos/monterrey-fwc26/" className="mt-10 inline-flex items-center gap-4 border-t border-zinc-300 pt-5 text-sm text-zinc-600 hover:text-zinc-900">
            <strong className="text-3xl font-semibold tracking-tight text-zinc-900">10 días</strong>
            <span>De desarrollo a producción.<br />Monterrey FWC26 <span aria-hidden="true">↗</span></span>
          </a>
        </div>
        <HumanAnimation />
      </div>
    </section>
  )
}

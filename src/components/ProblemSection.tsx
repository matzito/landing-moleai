const problems = [
  { number: '01', title: 'Tu equipo conecta lo que tus sistemas no.', text: 'Archivos que van y vienen, información duplicada y horas resolviendo a mano lo que debería fluir.' },
  { number: '02', title: 'La operación no puede esperar al software.', text: 'Hay una fecha, personas esperando y un negocio que sigue avanzando. Necesitas un equipo que entienda lo que está en juego.' },
  { number: '03', title: 'Una buena idea necesita salir del piloto.', text: 'No te falta otra demostración de tecnología. Te falta convertir una visión en una herramienta que la gente pueda usar.' },
]

export default function ProblemSection() {
  return (
    <section id="reto" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">El reto no es la tecnología</p>
          <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-[-0.04em] text-zinc-900 sm:text-5xl">Es todo lo que hoy no puedes hacer por culpa de ella.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {problems.map(problem => (
            <article key={problem.number} className="border-t border-zinc-400 pt-6">
              <span className="font-mono text-xs text-teal-700">{problem.number}</span>
              <h3 className="mt-6 max-w-sm text-2xl font-medium leading-snug tracking-tight text-zinc-900">{problem.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{problem.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

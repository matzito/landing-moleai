const steps = [
  { title: 'Primero, escuchar.', text: 'Nos sentamos con tu equipo para entender la operación, las personas y el resultado que importa.' },
  { title: 'Un plan compartido.', text: 'Definimos alcance, prioridades y criterios de aceptación. Sabes qué vamos a construir y por qué.' },
  { title: 'Construir y poner a prueba.', text: 'Hacemos entregas revisables, probamos los flujos importantes y ajustamos contigo antes de salir.' },
  { title: 'Acompañar la operación.', text: 'Preparamos la salida a producción y acordamos cómo dar seguimiento a la solución en el mundo real.' },
]

export default function WorkingTogether() {
  return (
    <section id="proceso" className="border-y border-zinc-300 bg-white/40 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Así trabajamos contigo</p>
        <h2 className="mt-5 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.04em] text-zinc-900 sm:text-5xl">Cerca de tu equipo.<br />Responsables del resultado.</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="border-t border-zinc-400 pt-5">
              <span className="font-mono text-xs text-teal-700">0{index + 1}</span>
              <h3 className="mt-5 text-lg font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

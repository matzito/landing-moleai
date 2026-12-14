const services = [
  { number: '01', title: 'Software a la medida de tu realidad.', text: 'Aplicaciones y plataformas que parten de cómo trabajan las personas, no de una plantilla. Diseñamos contigo y construimos para la operación.', link: 'Un sistema en producción en 10 días', href: '/proyectos/monterrey-fwc26/' },
  { number: '02', title: 'Sistemas que trabajan juntos.', text: 'Modernizamos e integramos lo que ya tienes para que la información llegue a donde se necesita. Arquitectura clara para dar el siguiente paso.', link: 'La modernización de Sorteos Tec', href: '/proyectos/sorteos-tec/' },
  { number: '03', title: 'Inteligencia con un propósito.', text: 'Integramos IA cuando ayuda a resolver un problema concreto, con supervisión humana y criterios de aceptación. Si no hace falta, no la forzamos.', link: 'Conversemos sobre tu operación', href: '#contact' },
]

export default function ValueProposition() {
  return (
    <section id="soluciones" className="bg-zinc-900 px-6 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">Lo que hacemos</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">Entendemos el problema.<br /><span className="text-teal-light">Nos hacemos cargo de construir.</span></h2>
          <p className="max-w-md self-end text-base leading-7 text-zinc-300">Trabajas con un equipo de ingeniería, no con una caja negra. Hablamos claro, tomamos decisiones contigo y medimos el avance por lo que funciona.</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map(service => (
            <article key={service.number} className="flex flex-col border-t border-white/25 pt-6">
              <span className="font-mono text-xs text-teal-light">{service.number}</span>
              <h3 className="mt-6 text-2xl font-medium tracking-tight">{service.title}</h3>
              <p className="mb-8 mt-4 text-sm leading-7 text-zinc-300">{service.text}</p>
              <a href={service.href} className="mt-auto text-sm font-medium underline decoration-white/40 underline-offset-8 hover:decoration-white">{service.link} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

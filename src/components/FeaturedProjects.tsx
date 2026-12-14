import { projects } from '@/lib/projects'
import ProjectVisual from './ProjectVisual'

export default function FeaturedProjects() {
  return (
    <section id="proyectos" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Trabajo que habla por nosotros</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-0.04em] text-zinc-900 sm:text-5xl">Grandes proyectos.<br />Consecuencias reales.</h2>
          <p className="max-w-xs text-sm leading-7 text-zinc-600">Personas que llegan. Boletos que generan confianza. Ciudades que comparten el camino.</p>
        </div>
        <div className="mt-14 divide-y divide-zinc-300">
          {projects.map((project, index) => (
            <article key={project.slug} className="grid items-center gap-8 py-10 first:pt-0 md:grid-cols-2 md:gap-14">
              <a href={`/proyectos/${project.slug}/`} aria-label={`Ver caso de ${project.name}`} className={index % 2 ? 'md:order-2' : ''}>
                <ProjectVisual slug={project.slug} />
              </a>
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-zinc-500">0{index + 1} / {project.sector}</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900">{project.name}</h3>
                <p className="mt-3 text-xl font-medium leading-snug text-zinc-800">{project.title}</p>
                <p className="mt-4 text-sm leading-7 text-zinc-600">{project.summary}</p>
                <div className="my-6 border-l-2 border-teal-brand pl-4">
                  <strong className="block text-3xl font-medium tracking-tight text-zinc-900">{project.metric}</strong>
                  <span className="text-xs text-zinc-600">{project.metricLabel}</span>
                </div>
                <a href={`/proyectos/${project.slug}/`} className="inline-flex items-center gap-5 rounded-full border border-zinc-400 px-5 py-3 text-sm font-medium hover:bg-white">Conoce el proyecto <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-3 max-w-3xl text-xs leading-6 text-zinc-500">Datos de los proyectos proporcionados por el equipo de Mole Engineering. Cada resultado corresponde al contexto de su proyecto; no es una promesa de resultados futuros.</p>
      </div>
    </section>
  )
}

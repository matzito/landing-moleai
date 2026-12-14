import { projects } from '@/lib/projects'
import ProjectLogo from './ProjectLogo'

export default function LogoWall() {
  return (
    <section aria-labelledby="proof-title" className="border-y border-zinc-300/70 bg-white/40 px-6 py-10">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">La confianza se construye</p>
          <h2 id="proof-title" className="mt-3 max-w-xs text-xl font-medium leading-snug tracking-tight text-zinc-800">Proyectos que ya forman parte de la vida real.</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {projects.map(project => (
            <a key={project.slug} href={`/proyectos/${project.slug}/`} className="rounded-xl border border-zinc-200 p-2 transition hover:border-zinc-400" aria-label={`Conoce el proyecto ${project.name}`}>
              <ProjectLogo project={project} />
              <p className="mt-2 text-center text-xs text-zinc-600">{project.name}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

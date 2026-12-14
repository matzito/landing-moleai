import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProjectLogo from '@/components/ProjectLogo'
import ProjectVisual from '@/components/ProjectVisual'
import { projects } from '@/lib/projects'
import '@/components/human-animation.css'

type ProjectPageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  return {
    title: `${project.name} — Proyectos de Mole Engineering`,
    description: project.summary,
    openGraph: { title: `${project.name} · Mole Engineering`, description: project.summary, locale: 'es_MX', type: 'website' },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()

  return (
    <div className="mole-site min-h-screen bg-background">
      <a href="#caso" className="sr-only fixed left-4 top-4 z-[60] rounded bg-white p-3 focus:not-sr-only">Ir al contenido</a>
      <Navbar />
      <main id="caso" className="mx-auto max-w-7xl px-6 pb-20 pt-32 sm:pt-40">
        <a href="/#proyectos" className="text-sm text-zinc-600 underline underline-offset-4">← Todos los proyectos</a>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">{project.sector}</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-zinc-900 sm:text-6xl">{project.name}</h1>
            <p className="mt-5 text-2xl font-medium leading-snug tracking-tight text-zinc-800 sm:text-3xl">{project.title}</p>
            <p className="mt-6 text-base leading-8 text-zinc-600">{project.summary}</p>
            <div className="my-8 border-l-2 border-teal-brand pl-5">
              <strong className="block text-4xl font-medium text-zinc-900">{project.metric}</strong>
              <p className="mt-2 text-sm text-zinc-600">{project.metricLabel}</p>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Alcance del proyecto">
              {project.capabilities.map(capability => <li key={capability} className="rounded-full border border-zinc-300 px-3 py-2 text-xs text-zinc-700">{capability}</li>)}
            </ul>
          </div>
          <div className="space-y-4">
            <ProjectVisual slug={project.slug} />
            <ProjectLogo project={project} />
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-zinc-300 pt-10 md:grid-cols-3">
          {[{ title: 'El reto', text: project.challenge }, { title: 'Lo que construimos', text: project.solution }, { title: 'En el mundo real', text: project.outcome }].map(section => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-zinc-900">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{section.text}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-xs leading-6 text-zinc-500">Información proporcionada por el equipo de Mole Engineering. Las ilustraciones son conceptuales, no capturas del producto. Los resultados describen este proyecto, no una garantía de desempeño futuro.</p>
        {project.website && <a href={project.website} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-zinc-700 underline underline-offset-4">Visitar {project.name} <span aria-hidden="true">↗</span></a>}
        <section className="mt-16 rounded-2xl bg-zinc-900 p-8 text-white sm:p-12">
          <h2 className="max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">Tu siguiente proyecto también puede cambiar algo.</h2>
          <a href="/#contact" className="btn-persimmon mt-7 inline-flex rounded-full px-6 py-4 text-sm font-semibold">Hablemos de tu idea <span className="ml-4" aria-hidden="true">↗</span></a>
        </section>
      </main>
      <Footer />
    </div>
  )
}

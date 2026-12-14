import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import LogoWall from '@/components/LogoWall'
import ProblemSection from '@/components/ProblemSection'
import ValueProposition from '@/components/ValueProposition'
import FeaturedProjects from '@/components/FeaturedProjects'
import WorkingTogether from '@/components/WorkingTogether'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Mole Engineering — Ingeniería humana. Impacto real.',
  description: 'Construimos software para grandes ideas: aplicaciones, sistemas conectados e inteligencia artificial con propósito. Conoce nuestros proyectos en movilidad y transformación digital.',
  openGraph: {
    title: 'Mole Engineering — Grandes ideas. Impacto real.',
    description: 'Personas, visión e ingeniería para construir soluciones que funcionan en el mundo real. Desde Monterrey, México.',
    locale: 'es_MX',
    type: 'website',
  },
}

export default function Page() {
  return (
    <div className="mole-site min-h-screen bg-background">
      <a href="#contenido" className="sr-only fixed left-4 top-4 z-[60] rounded bg-white p-3 focus:not-sr-only">Ir al contenido</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <LogoWall />
        <ProblemSection />
        <ValueProposition />
        <FeaturedProjects />
        <WorkingTogether />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

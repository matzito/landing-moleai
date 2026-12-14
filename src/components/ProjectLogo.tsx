'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Project } from '@/lib/projects'

export default function ProjectLogo({ project }: { project: Project }) {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <div className={`flex h-24 items-center justify-center rounded-xl px-6 ${project.logoOnDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}`}>
      {unavailable ? (
        <span className="text-center text-sm font-semibold">{project.name}<span className="block text-xs font-normal opacity-70">Logotipo no disponible</span></span>
      ) : (
        <Image
          src={project.logo}
          alt={project.name}
          width={180}
          height={72}
          unoptimized
          className="h-16 w-auto max-w-full object-contain grayscale transition duration-300 hover:grayscale-0"
          onError={() => {
            console.warn(`No se pudo cargar el logotipo de ${project.name}`)
            setUnavailable(true)
          }}
        />
      )}
    </div>
  )
}

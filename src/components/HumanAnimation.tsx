'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import './human-animation.css'

const captions = ['Todo empieza con personas.', 'Las ideas toman forma.', 'El resultado mueve al mundo.']

function Gear({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="human-gear">
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={-5} y={-radius - 6} width="10" height="12" rx="2" transform={`rotate(${i * 45})`} fill="currentColor" />
        ))}
        <circle r={radius} fill="#F0F2F3" stroke="currentColor" strokeWidth="7" />
        <circle r={radius / 3} fill="currentColor" />
      </g>
    </g>
  )
}

export default function HumanAnimation() {
  const reducedMotion = useReducedMotion()
  const [phase, setPhase] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
    const onVisibility = () => setVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (reducedMotion !== false || paused || !visible) return
    const timer = window.setInterval(() => setPhase(value => (value + 1) % 3), 3000)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, visible])

  // Keep the first client render identical to the server before reading media preferences.
  const reduce = ready && reducedMotion
  const current = reduce ? 2 : phase
  const still = paused || !visible || reducedMotion !== false || !ready

  return (
    <figure className="human-animation relative overflow-hidden rounded-[2rem] border border-zinc-900/10 bg-background" data-paused={still}>
      <div className="flex items-center justify-between px-6 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
        <span>Personas → Ideas → Impacto</span>
        <span aria-hidden="true">0{current + 1} / 03</span>
      </div>
      <div className="relative aspect-[6/5]" aria-hidden="true">
        <svg viewBox="0 0 600 500" className="absolute inset-0 h-full w-full" fill="none">
          <circle cx="300" cy="250" r="188" stroke="#d4d4d8" strokeDasharray="3 9" />
          <path d="M40 405H560M300 38V445" stroke="#e4e4e7" />
          <AnimatePresence mode="wait" initial={false}>
            {current === 0 && (
              <motion.g key="people" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>
                <ellipse cx="300" cy="394" rx="181" ry="15" fill="#d4d4d8" />
                <g fill="#a1a1aa">
                  <circle cx="171" cy="218" r="30" />
                  <path d="M112 360v-67q0-42 45-42h26q40 0 53 33l20 52-28 11-27-48v61z" />
                </g>
                <g fill="#71717a">
                  <circle cx="425" cy="215" r="31" />
                  <path d="M370 360v-64q0-44 42-44h29q43 0 47 44l9 64h-47l-9-53-16 53z" />
                </g>
                <g fill="#27272a">
                  <circle cx="300" cy="193" r="35" />
                  <path d="M241 360v-77q0-44 44-44h30q44 0 44 44v77z" />
                </g>
                <path d="M133 361h337M172 364v28m254-28v28" stroke="#27272a" strokeWidth="9" strokeLinecap="round" />
                <g className="human-idea" stroke="#52525b" strokeWidth="2.5">
                  <path d="M277 107a23 23 0 1146 0c0 12-10 15-12 26h-22c-2-11-12-14-12-26zM291 141h18M300 65V52M258 82l-10-9M342 82l10-9" />
                  <path d="M212 167l33-24m109 0 34 24" strokeDasharray="4 6" />
                </g>
              </motion.g>
            )}
            {current === 1 && (
              <motion.g key="mind" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                <g className="human-mind">
                  <path d="M224 419v-81c-41-22-66-62-66-110 0-78 57-132 130-132 77 0 131 52 131 122l27 58-35 14v45q0 26-28 26h-51v58" fill="#d4d4d8" stroke="#52525b" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M360 258h24m-12 49h32M226 420h106" stroke="#52525b" strokeWidth="4" strokeLinecap="round" />
                  <g className="human-process" stroke="#71717a" strokeWidth="2.5">
                    <path d="M262 168h68v-38h56M264 168v83h66v-46h56" strokeDasharray="5 5" />
                    <rect x="242" y="151" width="40" height="33" rx="6" fill="#F0F2F3" />
                    <rect x="312" y="235" width="34" height="29" rx="5" fill="#F0F2F3" />
                  </g>
                  <g className="text-zinc-700">
                    <Gear x={338} y={173} radius={23} />
                    <Gear x={385} y={132} radius={17} />
                  </g>
                </g>
              </motion.g>
            )}
            {current === 2 && (
              <motion.g key="impact" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }} fill="#27272a">
                <text x="70" y="184" fontSize="58" fontWeight="800" letterSpacing="-3">Visión.</text>
                <text x="70" y="257" fontSize="58" fontWeight="800" letterSpacing="-3">Ingeniería.</text>
                <text x="70" y="330" fontSize="58" fontWeight="800" letterSpacing="-3" fill="#0d9488">Impacto real.</text>
                <path d="M76 363h412m-19-13 19 13-19 13" stroke="#0d9488" strokeWidth="3" />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </div>
      <figcaption className="flex min-h-20 items-center justify-between gap-4 border-t border-zinc-900/10 px-6 py-4">
        <p className="text-sm font-medium text-zinc-700">{captions[current]}</p>
        {!reduce && (
          <button type="button" className="rounded-full border border-zinc-400 px-3 py-2 text-xs text-zinc-700 hover:bg-white" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
            {paused ? 'Reanudar' : 'Pausar'}<span className="sr-only"> animación</span>
          </button>
        )}
      </figcaption>
      <p className="sr-only">Tres personas idean una solución; un rostro abstracto acerca su pensamiento, con procesos y engranes conectados; las ideas se convierten en visión, ingeniería e impacto real.</p>
    </figure>
  )
}

export default function ProjectVisual({ slug }: { slug: string }) {
  return (
    <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl ${slug === 'sorteos-tec' ? 'bg-zinc-200' : slug === 'tripmex' ? 'bg-teal-brand/10' : 'bg-teal-brand/5'}`}>
      <svg viewBox="0 0 480 360" className="h-full w-full text-zinc-800" fill="none" aria-hidden="true">
        <circle cx="240" cy="180" r="132" stroke="currentColor" strokeOpacity="0.13" />
        <circle cx="240" cy="180" r="100" stroke="currentColor" strokeOpacity="0.13" />
        {slug === 'sorteos-tec' ? (
          <g transform="rotate(-10 240 180)">
            <path d="M102 106h276v53a21 21 0 000 42v53H102v-53a21 21 0 000-42z" fill="#ffffff" stroke="currentColor" strokeWidth="2" />
            <path d="M298 108v144" stroke="currentColor" strokeDasharray="5 7" />
            <path d="M129 211h135m-135 9h135m-135 8h135" stroke="currentColor" strokeWidth="3" />
            <text x="128" y="149" fill="currentColor" fontSize="12" letterSpacing="2">SORTEOS TEC</text>
            <text x="128" y="185" fill="currentColor" fontSize="27" fontWeight="600">e-ticket</text>
            <rect x="319" y="149" width="37" height="37" rx="8" stroke="currentColor" strokeWidth="2" />
            <path d="m327 168 7 7 15-17" stroke="currentColor" strokeWidth="3" />
          </g>
        ) : (
          <g stroke="currentColor" strokeWidth="2">
            <path d="M64 265h352M90 264v-84h45v84m22 0V142h49v122m69 0V154h45v110m23 0V116h43v148" strokeOpacity="0.24" />
            <path d="M74 224c56 0 40-120 115-120s40 125 113 125 56-84 104-84" strokeDasharray="6 7" />
            {[{ x: 74, y: 224 }, { x: 189, y: 104 }, { x: 302, y: 229 }, { x: 406, y: 145 }].map(point => (
              <g key={point.x}>
                <circle cx={point.x} cy={point.y} r="12" fill="#ffffff" />
                <circle cx={point.x} cy={point.y} r="4" fill="currentColor" />
              </g>
            ))}
            {slug === 'tripmex' ? (
              <g transform="translate(202 176)">
                <rect width="73" height="37" rx="12" fill="#ffffff" />
                <path d="m10 0 10-19h32L64 0M36-18V0" />
                <circle cx="17" cy="37" r="7" fill="currentColor" /><circle cx="57" cy="37" r="7" fill="currentColor" />
              </g>
            ) : (
              <g transform="translate(217 159)">
                <rect width="55" height="76" rx="7" fill="#ffffff" />
                <path d="M17 0v-12h21V0M13 46h29m-29 9h20" />
                <circle cx="28" cy="26" r="8" />
              </g>
            )}
          </g>
        )}
      </svg>
      <span className="absolute bottom-4 left-5 text-[10px] uppercase tracking-[0.12em] text-zinc-600">Ilustración conceptual · Mole Engineering</span>
    </div>
  )
}

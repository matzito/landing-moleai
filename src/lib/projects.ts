export type Project = {
  slug: string
  name: string
  sector: string
  title: string
  summary: string
  challenge: string
  solution: string
  outcome: string
  metric: string
  metricLabel: string
  capabilities: string[]
  logo: string
  logoOnDark?: boolean
  website?: string
}

// Client-provided case facts. Volumes describe each operation, not a promised uplift.
export const projects: Project[] = [
  {
    slug: 'monterrey-fwc26',
    name: 'Monterrey FWC26',
    sector: 'Movilidad · Evento mundial',
    title: 'Una ciudad en movimiento. Una fecha que no podía esperar.',
    summary: 'Un sistema de VAPs entregado en 10 días para la movilidad de 25,000 personas durante el Mundial 2026 en Monterrey.',
    challenge: 'Resolver la operación de VAPs para un evento de escala mundial, con una fecha de salida inamovible en Monterrey, Nuevo León.',
    solution: 'Construimos y llevamos a producción el sistema de VAPs en 10 días, con el foco puesto en las personas y en la operación del evento.',
    outcome: 'El sistema acompañó la movilidad de 25,000 personas. El equipo reportó una entrega sin errores en producción durante el evento.',
    metric: '10 días',
    metricLabel: 'de desarrollo a producción',
    capabilities: ['Sistema de VAPs', 'Operación de movilidad', 'Puesta en producción'],
    logo: 'https://pbs.twimg.com/profile_images/1991990123185991680/Y2e1jWm1_400x400.jpg',
  },
  {
    slug: 'sorteos-tec',
    name: 'Sorteos Tec',
    sector: 'Sorteos · Transformación digital',
    title: 'La confianza de siempre. Una nueva forma de participar.',
    summary: 'Modernización de sistemas, una aplicación móvil y boleto seguro e-ticket para una operación que emite más de 5 millones de boletos al año.',
    challenge: 'Modernizar una operación de emisión de más de 5 millones de boletos anuales y llevar la experiencia a dispositivos móviles.',
    solution: 'Trabajamos en la modernización del sistema con una arquitectura distribuida, una aplicación móvil y un boleto seguro e-ticket.',
    outcome: 'Una nueva base tecnológica para la experiencia móvil y el boleto digital. El volumen anual corresponde a la operación de Sorteos Tec; no representa un incremento atribuido al proyecto.',
    metric: '+5 millones',
    metricLabel: 'de boletos al año en su operación',
    capabilities: ['Aplicación móvil', 'Arquitectura distribuida', 'Boleto seguro e-ticket'],
    logo: 'https://content.sorteostec.org/sites/default/files/menu_icons/Principal-Blanco_5_0.png',
    logoOnDark: true,
    website: 'https://sorteostec.org/',
  },
  {
    slug: 'tripmex',
    name: 'TripMex',
    sector: 'Movilidad compartida · Monterrey',
    title: 'Compartir el camino también es transformar la ciudad.',
    summary: 'Tecnología para una solución de movilidad compartida, implementada en Monterrey, Nuevo León.',
    challenge: 'Abordar uno de los retos cotidianos de la ciudad: la movilidad de las personas en Monterrey y su área de influencia.',
    solution: 'Desarrollamos software para una propuesta de movilidad compartida, con la experiencia de las personas como punto de partida.',
    outcome: 'La solución está implementada en Monterrey, Nuevo León. El proyecto muestra cómo el software puede ponerse al servicio de una necesidad social concreta.',
    metric: 'Monterrey',
    metricLabel: 'movilidad compartida en operación',
    capabilities: ['Movilidad compartida', 'Desarrollo de software', 'Implementación local'],
    logo: 'https://tripmex.com/landing/assets/img/Logo%20TripMex.png',
    website: 'http://tripmex.com/',
  },
]

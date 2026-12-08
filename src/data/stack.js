export const TECH_CATEGORY_META = {
  frontend: {
    label: 'Frontend',
    description: 'Interfaces, componentes y comportamiento del cliente.',
  },
  backend: {
    label: 'Backend',
    description: 'API, persistencia y servicios del servidor.',
  },
  tools: {
    label: 'Soporte y herramientas',
    description: 'Soporte TI, control de versiones, build y calidad del código.',
  },
  ai: {
    label: 'Inteligencia artificial',
    description: 'Herramientas de IA aplicadas al desarrollo y al soporte.',
  },
}

export const TECH_CATEGORY_ORDER = ['frontend', 'backend', 'tools']

// La vista de Stack muestra solo tres tarjetas principales. Estos nombres
// se buscan en tech_stack para conservar la descripción y el icono de la base.
export const FEATURED_TECHNOLOGY_NAMES = ['React', 'Node.js', 'PostgreSQL']

export function getFeaturedTechnologies(techStack = []) {
  const featured = FEATURED_TECHNOLOGY_NAMES.map((name) =>
    techStack.find((technology) => technology.name === name),
  ).filter(Boolean)

  if (featured.length === FEATURED_TECHNOLOGY_NAMES.length) {
    return featured
  }

  // Si falta alguna de las tres, se completa con las demás tecnologías
  // disponibles para no dejar la sección vacía.
  const fallback = techStack.filter(
    (technology) => !featured.some((item) => item.id === technology.id),
  )

  return [...featured, ...fallback].slice(0, FEATURED_TECHNOLOGY_NAMES.length)
}

export const EXPERIENCE_TYPE_META = {
  work: { label: 'Experiencia laboral' },
}

export const EDUCATION_STATUS_LABELS = {
  completed: 'Completado',
  in_progress: 'En curso',
  planned: 'Planeado',
}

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

export const EXPERIENCE_TYPE_META = {
  work: { label: 'Experiencia laboral' },
  personal: { label: 'Proyecto personal' },
  education: { label: 'Formación académica' },
}

export const EXPERIENCE_TYPE_ORDER = ['work', 'personal', 'education']

export const EDUCATION_STATUS_LABELS = {
  completed: 'Completado',
  in_progress: 'En curso',
  planned: 'Planificado',
}

// La formación vive en la tabla education. Si no existe una experiencia de
// tipo "education", se agrega al timeline para mantener los tres tipos.
// La función es pura para poder reutilizarla y probarla por separado.
export function buildTimeline(experiences = [], education = []) {
  if (experiences.some((experience) => experience.type === 'education')) {
    return experiences
  }

  return [
    ...experiences,
    ...education.map((study) => ({
      id: `education-${study.id}`,
      profileId: study.profileId ?? null,
      type: 'education',
      period: study.period,
      role: study.degree,
      organization: study.institution,
      description: study.description ?? '',
      achievements: [],
    })),
  ]
}

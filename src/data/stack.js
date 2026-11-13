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
    description: 'Integración de modelos y diseño de instrucciones.',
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

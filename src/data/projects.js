// Regla del proyecto: diez tarjetas por página.
export const PROJECTS_PER_PAGE = 10

export const PROJECT_CATEGORY_META = {
  frontend: {
    label: 'Frontend',
    description: 'Interfaces, componentes y experiencia de usuario.',
  },
  backend: {
    label: 'Backend',
    description: 'API, validaciones y persistencia de datos.',
  },
  fullstack: {
    label: 'Full stack',
    description: 'Aplicaciones completas, de la interfaz a la base de datos.',
  },
}

export const PROJECT_CATEGORY_ORDER = ['frontend', 'backend', 'fullstack']

// Une las tecnologías de todos los proyectos, elimina repetidas con Set
// y las ordena alfabéticamente en español.
export function getProjectTechnologies(projects) {
  const technologies = projects.flatMap(
    (project) => project.technologies ?? [],
  )

  return [...new Set(technologies)].sort((first, second) =>
    first.localeCompare(second, 'es', { sensitivity: 'base' }),
  )
}

// Devuelve solo los proyectos que cumplen AMBOS filtros.
// "all" significa "sin filtrar".
export function filterProjects(
  projects,
  { category = 'all', technology = 'all' } = {},
) {
  return projects.filter((project) => {
    const matchesCategory =
      category === 'all' || project.category === category
    const matchesTechnology =
      technology === 'all' ||
      (project.technologies ?? []).includes(technology)

    return matchesCategory && matchesTechnology
  })
}

// Calcula la página válida y devuelve solo los elementos de esa página.
// Si se pide una página fuera de rango, se ajusta a la primera o a la última.
export function paginateItems(items, page, pageSize = PROJECTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * pageSize

  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    totalPages,
  }
}

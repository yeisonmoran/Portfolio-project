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

function normalizeFilter(value) {
  return typeof value === 'string'
    ? value.trim().toLocaleLowerCase('es')
    : ''
}

// Devuelve solo los proyectos que cumplen AMBOS filtros.
// La categoría es exacta y la tecnología es texto libre: basta con que
// alguna tecnología del proyecto contenga lo escrito por el usuario.
// "all" o un texto vacío significan "sin filtrar".
export function filterProjects(
  projects,
  { category = 'all', technology = '' } = {},
) {
  const technologyQuery =
    technology === 'all' ? '' : normalizeFilter(technology)

  return projects.filter((project) => {
    const matchesCategory =
      category === 'all' || project.category === category
    const matchesTechnology =
      !technologyQuery ||
      (project.technologies ?? []).some((item) =>
        normalizeFilter(item).includes(technologyQuery),
      )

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

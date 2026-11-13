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

export function getProjectTechnologies(projects) {
  const technologies = projects.flatMap(
    (project) => project.technologies ?? [],
  )

  return [...new Set(technologies)].sort((first, second) =>
    first.localeCompare(second, 'es', { sensitivity: 'base' }),
  )
}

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

import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProjectCard } from '../components/projects/ProjectCard.jsx'
import { ProjectDetailPanel } from '../components/projects/ProjectDetailPanel.jsx'
import { ProjectFilters } from '../components/projects/ProjectFilters.jsx'
import { Button } from '../components/ui/Button.jsx'
import {
  EmptyState,
  ErrorMessage,
  Loader,
} from '../components/ui/Feedback.jsx'
import { Pagination } from '../components/ui/Pagination.jsx'
import { SectionHeading } from '../components/ui/SectionHeading.jsx'
import {
  filterProjects,
  getProjectTechnologies,
  paginateItems,
} from '../data/projects.js'
import { usePortfolio } from '../hooks/usePortfolio.js'

const EMPTY_PROJECTS = []

export function ProjectsPage() {
  const { portfolio, status, error, reload } = usePortfolio()
  const projects = useMemo(
    () => portfolio?.projects ?? EMPTY_PROJECTS,
    [portfolio],
  )

  const [category, setCategory] = useState('all')
  const [technology, setTechnology] = useState('all')
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const technologies = useMemo(
    () => getProjectTechnologies(projects),
    [projects],
  )

  const filteredProjects = useMemo(
    () => filterProjects(projects, { category, technology }),
    [projects, category, technology],
  )

  const pagination = useMemo(
    () => paginateItems(filteredProjects, page),
    [filteredProjects, page],
  )

  const selectedSlug = searchParams.get('proyecto')
  const selectedProject =
    projects.find((project) => project.slug === selectedSlug) ?? null

  const openProject = useCallback(
    (project) => {
      const nextParams = new URLSearchParams(searchParams)
      nextParams.set('proyecto', project.slug)
      setSearchParams(nextParams)
    },
    [searchParams, setSearchParams],
  )

  const closeProject = useCallback(() => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('proyecto')
    setSearchParams(nextParams, { replace: true })
  }, [searchParams, setSearchParams])

  function handleCategoryChange(event) {
    setCategory(event.target.value)
    setPage(1)
  }

  function handleTechnologyChange(event) {
    setTechnology(event.target.value)
    setPage(1)
  }

  function handleResetFilters() {
    setCategory('all')
    setTechnology('all')
    setPage(1)
  }

  if (status === 'loading') {
    return <Loader label="Cargando proyectos..." />
  }

  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  return (
    <section className="page projects-page">
      <SectionHeading
        eyebrow="Proyectos"
        title="Proyectos que resuelven necesidades concretas"
        description="Explora el catálogo por categoría o tecnología, revisa diez proyectos por página y abre el detalle de cada uno."
      />

      <div className="projects-toolbar">
        <ProjectFilters
          category={category}
          technology={technology}
          technologies={technologies}
          onCategoryChange={handleCategoryChange}
          onTechnologyChange={handleTechnologyChange}
          onReset={handleResetFilters}
        />

        <p className="projects-count" role="status" aria-live="polite">
          <strong>{filteredProjects.length}</strong> de {projects.length}{' '}
          proyectos
        </p>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          title="Todavía no hay proyectos registrados."
          description="Carga el seed de Supabase o agrega proyectos en la tabla projects."
        />
      ) : filteredProjects.length === 0 ? (
        <div className="projects-empty">
          <strong>No hay proyectos que coincidan con esos filtros.</strong>
          <p>Prueba con otra categoría u otra tecnología.</p>
          <Button variant="secondary" onClick={handleResetFilters}>
            Limpiar filtros
          </Button>
        </div>
      ) : (
        <>
          <div className="projects-grid">
            {pagination.items.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={openProject}
              />
            ))}
          </div>

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onChange={setPage}
          />
        </>
      )}

      {selectedProject && (
        <ProjectDetailPanel
          project={selectedProject}
          onClose={closeProject}
        />
      )}
    </section>
  )
}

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

  // Los filtros del formulario son "borrador". Solo se aplican al pulsar
  // Filtrar, así el usuario puede escribir sin que la lista cambie a medias.
  const [draftFilters, setDraftFilters] = useState({
    category: 'all',
    technology: '',
  })
  const [appliedFilters, setAppliedFilters] = useState(draftFilters)
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const technologies = useMemo(
    () => getProjectTechnologies(projects),
    [projects],
  )

  const filteredProjects = useMemo(
    () => filterProjects(projects, appliedFilters),
    [projects, appliedFilters],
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
    setDraftFilters((currentFilters) => ({
      ...currentFilters,
      category: event.target.value,
    }))
  }

  function handleTechnologyChange(event) {
    setDraftFilters((currentFilters) => ({
      ...currentFilters,
      technology: event.target.value,
    }))
  }

  function handleApplyFilters(event) {
    event.preventDefault()
    setAppliedFilters({
      category: draftFilters.category,
      technology: draftFilters.technology.trim(),
    })
    setPage(1)
  }

  function handleResetFilters() {
    const resetFilters = { category: 'all', technology: '' }
    setDraftFilters(resetFilters)
    setAppliedFilters(resetFilters)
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
        description="Una selección de trabajos de desarrollo web, APIs, soporte técnico e integración con inteligencia artificial."
      />

      <div className="projects-toolbar">
        <ProjectFilters
          category={draftFilters.category}
          technology={draftFilters.technology}
          technologies={technologies}
          onCategoryChange={handleCategoryChange}
          onTechnologyChange={handleTechnologyChange}
          onApply={handleApplyFilters}
          onReset={handleResetFilters}
        />

        <p className="projects-count" role="status" aria-live="polite">
          <strong>{filteredProjects.length}</strong> de {projects.length}{' '}
          proyectos
        </p>
      </div>

      {projects.length === 0 ? (
        <EmptyState title="Muy pronto habrá proyectos publicados." />
      ) : filteredProjects.length === 0 ? (
        <div className="projects-empty">
          <strong>No hay proyectos con esos filtros.</strong>
          <p>Prueba otra combinación o limpia los filtros.</p>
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

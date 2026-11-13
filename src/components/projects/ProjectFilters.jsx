import {
  PROJECT_CATEGORY_META,
  PROJECT_CATEGORY_ORDER,
} from '../../data/projects.js'
import { Button } from '../ui/Button.jsx'

export function ProjectFilters({
  category,
  technology,
  technologies,
  onCategoryChange,
  onTechnologyChange,
  onReset,
}) {
  const hasActiveFilters = category !== 'all' || technology !== 'all'

  return (
    <div
      className="projects-filters"
      role="group"
      aria-label="Filtros de proyectos"
    >
      <div className="projects-filter">
        <label className="projects-filter__label" htmlFor="project-category">
          Categoría
        </label>
        <select
          id="project-category"
          className="projects-filter__select"
          value={category}
          onChange={onCategoryChange}
        >
          <option value="all">Todas las categorías</option>
          {PROJECT_CATEGORY_ORDER.map((categoryKey) => (
            <option key={categoryKey} value={categoryKey}>
              {PROJECT_CATEGORY_META[categoryKey].label}
            </option>
          ))}
        </select>
      </div>

      <div className="projects-filter">
        <label className="projects-filter__label" htmlFor="project-technology">
          Tecnología
        </label>
        <select
          id="project-technology"
          className="projects-filter__select"
          value={technology}
          onChange={onTechnologyChange}
        >
          <option value="all">Todas las tecnologías</option>
          {technologies.map((technologyName) => (
            <option key={technologyName} value={technologyName}>
              {technologyName}
            </option>
          ))}
        </select>
      </div>

      <Button
        variant="secondary"
        className="projects-filter__reset"
        onClick={onReset}
        disabled={!hasActiveFilters}
      >
        Limpiar filtros
      </Button>
    </div>
  )
}

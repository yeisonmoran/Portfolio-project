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
  onApply,
  onReset,
}) {
  const hasDraftFilters =
    category !== 'all' || technology.trim().length > 0

  return (
    <form
      className="projects-filters"
      aria-label="Filtros de proyectos"
      onSubmit={onApply}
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
          Tecnología (texto libre)
        </label>
        <input
          id="project-technology"
          className="projects-filter__input"
          type="search"
          value={technology}
          onChange={onTechnologyChange}
          list="project-technology-options"
          autoComplete="off"
          placeholder="Ej. React, Node, PostgreSQL"
        />
        <datalist id="project-technology-options">
          {technologies.map((technologyName) => (
            <option key={technologyName} value={technologyName} />
          ))}
        </datalist>
      </div>

      <div className="projects-filter__actions">
        <Button type="submit">Filtrar</Button>
        <Button
          variant="secondary"
          className="projects-filter__reset"
          onClick={onReset}
          disabled={!hasDraftFilters}
        >
          Limpiar filtros
        </Button>
      </div>
    </form>
  )
}

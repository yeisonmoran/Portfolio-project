import { Link } from 'react-router-dom'
import { PROJECT_CATEGORY_META } from '../../data/projects.js'
import { Badge } from '../ui/Badge.jsx'

const MAX_VISIBLE_TECHNOLOGIES = 4

export function ProjectCard({ project, index, onOpen, to }) {
  const category = PROJECT_CATEGORY_META[project.category]
  const technologies = project.technologies ?? []
  const visibleTechnologies = technologies.slice(0, MAX_VISIBLE_TECHNOLOGIES)
  const remainingTechnologies =
    technologies.length - visibleTechnologies.length

  const actionClassName = 'project-card__action'
  const actionLabel = `Ver detalle de ${project.title}`

  return (
    <article
      className="project-card"
      style={{ '--project-accent': project.accent || 'var(--color-accent)' }}
    >
      <div className="project-card__top">
        <Badge>{category?.label ?? project.category}</Badge>
        <span className="project-card__year">
          {project.year ?? 'Sin año'}
        </span>
      </div>

      <div className="project-card__heading">
        <span className="project-card__index" aria-hidden="true">
          {String((index ?? 0) + 1).padStart(2, '0')}
        </span>
        <h3>{project.title}</h3>
      </div>

      <p className="project-card__summary">{project.summary}</p>

      {technologies.length > 0 && (
        <ul className="project-card__tech" aria-label="Tecnologías">
          {visibleTechnologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
          {remainingTechnologies > 0 && (
            <li className="project-card__tech-more">
              +{remainingTechnologies}
            </li>
          )}
        </ul>
      )}

      <div className="project-card__footer">
        {project.featured && (
          <span className="project-card__featured">Destacado</span>
        )}

        {to ? (
          <Link
            className={actionClassName}
            to={to}
            aria-label={actionLabel}
          >
            Ver detalle <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <button
            type="button"
            className={actionClassName}
            onClick={() => onOpen?.(project)}
            aria-label={actionLabel}
          >
            Ver detalle <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </article>
  )
}

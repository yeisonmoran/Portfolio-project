import { useEffect, useRef } from 'react'
import { PROJECT_CATEGORY_META } from '../../data/projects.js'
import { Badge } from '../ui/Badge.jsx'

// Elementos que pueden recibir foco con Tab. Se usan para que el foco no
// se escape del panel mientras está abierto.
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function ProjectDetailPanel({ project, onClose }) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const category = PROJECT_CATEGORY_META[project.category]
  const technologies = project.technologies ?? []
  const highlights = project.highlights ?? []

  useEffect(() => {
    // Guardamos qué elemento tenía el foco y cómo estaba el scroll antes
    // de abrir el panel, para restaurarlos al cerrarlo.
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow

    // Bloquea el scroll de la página de fondo y enfoca el botón de cierre.
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      // Escape cierra el panel.
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      // Trampa de foco: al llegar al último elemento, Tab vuelve al primero
      // (y Shift + Tab hace lo contrario).

      const focusableElements =
        panelRef.current?.querySelectorAll(FOCUSABLE_SELECTOR)

      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    // Limpieza: quita el listener, devuelve el scroll y el foco.
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [onClose])

  return (
    // Clic en el fondo oscuro (no dentro del panel) cierra el detalle.
    <div
      className="project-drawer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <aside
        className="project-drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        ref={panelRef}
      >
        <header className="project-drawer__header">
          <div className="project-drawer__meta">
            <Badge>{category?.label ?? project.category}</Badge>
            <span>{project.year ?? 'Sin año'}</span>
            {project.featured && (
              <span className="project-drawer__featured">Destacado</span>
            )}
          </div>

          <button
            type="button"
            className="project-drawer__close"
            onClick={onClose}
            ref={closeButtonRef}
            aria-label="Cerrar detalle del proyecto"
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="project-drawer__body">
          <p className="eyebrow">Detalle del proyecto</p>
          <h2 id="project-detail-title">{project.title}</h2>
          <p className="project-detail__summary">{project.summary}</p>
          <p className="project-detail__description">{project.description}</p>

          {highlights.length > 0 && (
            <section
              className="project-detail__section"
              aria-labelledby="project-highlights-title"
            >
              <h3 id="project-highlights-title">Aportes principales</h3>
              <ul className="project-detail__highlights">
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>
          )}

          {technologies.length > 0 && (
            <section
              className="project-detail__section"
              aria-labelledby="project-tech-title"
            >
              <h3 id="project-tech-title">Tecnologías</h3>
              <ul className="project-detail__tech">
                {technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </section>
          )}

          {(project.demoUrl || project.repoUrl) && (
            <div className="project-detail__actions">
              {project.demoUrl && (
                <a
                  className="button button--primary"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  className="button button--secondary"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repositorio
                </a>
              )}
            </div>
          )}

          {!project.demoUrl && !project.repoUrl && (
            <p className="project-detail__note">
              Este proyecto aún no tiene enlaces públicos registrados.
            </p>
          )}
        </div>
      </aside>
    </div>
  )
}

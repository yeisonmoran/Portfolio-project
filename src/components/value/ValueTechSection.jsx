import { TECH_CATEGORY_META, TECH_CATEGORY_ORDER } from '../../data/stack.js'
import { Badge } from '../ui/Badge.jsx'
import { EmptyState } from '../ui/Feedback.jsx'

const TECH_CATEGORIES = [...TECH_CATEGORY_ORDER, 'ai']

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function ValueTechSection({ technologies }) {
  const groups = TECH_CATEGORIES.map((category) => ({
    key: category,
    ...TECH_CATEGORY_META[category],
    items: technologies.filter(
      (technology) => technology.category === category,
    ),
  })).filter((group) => group.items.length > 0)

  return (
    <section
      className="value-section"
      id="tecnologias"
      aria-labelledby="value-tech-title"
    >
      <div className="value-section__header">
        <div>
          <span className="eyebrow">Tecnologías</span>
          <h2 id="value-tech-title">Con qué trabajo</h2>
        </div>
        <p>
          Soporte, frontend, backend, herramientas e inteligencia artificial
          organizados por área.
        </p>
      </div>

      {groups.length === 0 ? (
        <EmptyState
          title="Todavía no hay tecnologías registradas."
          description="Carga el seed de Supabase para ver el stack."
        />
      ) : (
        <div className="value-tech-groups">
          {groups.map((group) => (
            <div className="value-tech-group" key={group.key}>
              <div className="value-tech-group__header">
                <h3>{group.label}</h3>
                <Badge>{group.items.length}</Badge>
              </div>

              <ul className="value-tech-list">
                {group.items.map((technology) => (
                  <li className="value-tech-chip" key={technology.id}>
                    {technology.icon ? (
                      <img
                        src={technology.icon}
                        alt=""
                        width="18"
                        height="18"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span
                        className="value-tech-chip__fallback"
                        aria-hidden="true"
                      >
                        {getInitials(technology.name)}
                      </span>
                    )}
                    <span>{technology.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

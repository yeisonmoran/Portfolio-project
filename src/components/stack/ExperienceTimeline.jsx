import {
  EXPERIENCE_TYPE_META,
  EXPERIENCE_TYPE_ORDER,
} from '../../data/stack.js'
import { EmptyState } from '../ui/Feedback.jsx'
import { ProfileBadge } from '../ui/ProfileBadge.jsx'

export function ExperienceTimeline({ experiences = [], profiles = [] }) {
  if (experiences.length === 0) {
    return (
      <EmptyState
        title="Todavía no hay experiencias registradas."
        description="Agrega las etapas laborales, personales y académicas en la tabla experiences."
      />
    )
  }

  return (
    <div className="timeline-wrapper">
      <ul className="timeline-legend" aria-label="Tipos de experiencia">
        {EXPERIENCE_TYPE_ORDER.map((type) => (
          <li
            className={`timeline-legend__item timeline-legend__item--${type}`}
            key={type}
          >
            <span className="timeline-legend__dot" aria-hidden="true" />
            {EXPERIENCE_TYPE_META[type].label}
          </li>
        ))}
      </ul>

      <ol className="timeline">
        {experiences.map((experience, index) => {
          const type = EXPERIENCE_TYPE_META[experience.type]
            ? experience.type
            : 'work'
          const meta = EXPERIENCE_TYPE_META[type]

          return (
            <li
              className={`timeline-item timeline-item--${type}`}
              key={experience.id ?? `${type}-${index}`}
            >
              <span className="timeline-item__marker" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <article className="timeline-item__content">
                <div className="timeline-item__meta">
                  <span className="timeline-item__type">{meta.label}</span>
                  <span className="timeline-item__period">
                    {experience.period}
                  </span>
                  <ProfileBadge
                    profiles={profiles}
                    profileId={experience.profileId}
                  />
                </div>

                <h3 className="timeline-item__role">{experience.role}</h3>
                <p className="timeline-item__organization">
                  {experience.organization}
                </p>
                <p className="timeline-item__description">
                  {experience.description}
                </p>

                {experience.achievements?.length > 0 && (
                  <ul className="timeline-item__achievements">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

import { EDUCATION_STATUS_LABELS } from '../../data/stack.js'
import { EmptyState } from '../ui/Feedback.jsx'
import { ProfileBadge } from '../ui/ProfileBadge.jsx'

export function EducationTimeline({ education = [], profiles = [] }) {
  if (education.length === 0) {
    return <EmptyState title="Muy pronto habrá estudios publicados." />
  }

  return (
    <div className="timeline-wrapper">
      <ol className="timeline">
        {education.map((item, index) => {
          const status =
            EDUCATION_STATUS_LABELS[item.status] ?? 'Formación académica'

          return (
            <li
              className="timeline-item timeline-item--education"
              key={item.id ?? `education-${index}`}
            >
              <span className="timeline-item__marker" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <article className="timeline-item__content">
                <div className="timeline-item__meta">
                  <span className="timeline-item__type">
                    Formación académica
                  </span>
                  <span className="timeline-item__period">
                    {item.period} · {status}
                  </span>
                  <ProfileBadge
                    profiles={profiles}
                    profileId={item.profileId}
                  />
                </div>

                <h3 className="timeline-item__role">{item.degree}</h3>
                <p className="timeline-item__organization">
                  {item.institution}
                </p>
                {item.description && (
                  <p className="timeline-item__description">
                    {item.description}
                  </p>
                )}
              </article>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

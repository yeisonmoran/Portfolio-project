import { EDUCATION_STATUS_LABELS } from '../../data/stack.js'
import { Badge } from '../ui/Badge.jsx'

export function StudyCard({ study }) {
  const statusLabel = EDUCATION_STATUS_LABELS[study.status]

  return (
    <article className="study-card">
      <div className="study-card__header">
        <span className="study-card__period">{study.period}</span>
        {statusLabel && <Badge>{statusLabel}</Badge>}
      </div>

      <h3 className="study-card__degree">{study.degree}</h3>
      <p className="study-card__institution">{study.institution}</p>

      {study.description && (
        <p className="study-card__description">{study.description}</p>
      )}
    </article>
  )
}

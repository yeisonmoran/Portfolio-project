import { ValueCard } from './ValueCard.jsx'

export function ValueSection({
  id,
  eyebrow,
  title,
  description,
  items,
  tone = 'service',
}) {
  return (
    <section
      className="value-section"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="value-section__header">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <p>{description}</p>
      </div>

      <div className="value-grid">
        {items.map((item, index) => (
          <ValueCard key={item.id} item={item} index={index} tone={tone} />
        ))}
      </div>
    </section>
  )
}

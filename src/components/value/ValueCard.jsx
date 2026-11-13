export function ValueCard({ item, index, tone = 'service' }) {
  return (
    <article className={`value-item value-item--${tone}`}>
      <div className="value-item__top">
        <span className="value-item__number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="value-item__mark" aria-hidden="true" />
      </div>

      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  )
}

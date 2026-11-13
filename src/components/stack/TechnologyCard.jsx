function getInitials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function TechnologyCard({ technology }) {
  return (
    <article className="tech-card">
      <div className="tech-card__logo-wrap">
        {technology.icon ? (
          <img
            className="tech-card__logo"
            src={technology.icon}
            alt=""
            width="38"
            height="38"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="tech-card__fallback" aria-hidden="true">
            {getInitials(technology.name)}
          </span>
        )}
      </div>

      <div>
        <h3 className="tech-card__name">{technology.name}</h3>
        {technology.description && (
          <p className="tech-card__description">{technology.description}</p>
        )}
      </div>
    </article>
  )
}

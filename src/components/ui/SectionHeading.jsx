export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = 'h1',
}) {
  return (
    <header className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </header>
  )
}

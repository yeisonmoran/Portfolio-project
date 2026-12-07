import { ExperienceTimeline } from '../components/stack/ExperienceTimeline.jsx'
import { TechnologyCard } from '../components/stack/TechnologyCard.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import {
  EmptyState,
  ErrorMessage,
  Loader,
} from '../components/ui/Feedback.jsx'
import { SectionHeading } from '../components/ui/SectionHeading.jsx'
import {
  TECH_CATEGORY_META,
  TECH_CATEGORY_ORDER,
} from '../data/stack.js'
import { usePortfolio } from '../hooks/usePortfolio.js'

export function StackPage() {
  const { portfolio, status, error, reload } = usePortfolio()

  if (status === 'loading') {
    return <Loader label="Cargando stack tecnológico..." />
  }

  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const techStack = portfolio?.techStack ?? []
  const experiences = portfolio?.experiences ?? []
  const profiles = portfolio?.profiles ?? []

  // La vista muestra solo las experiencias laborales. Los proyectos
  // personales y la formación quedan fuera de este stack.
  const workExperiences = experiences.filter(
    (experience) => experience.type === 'work',
  )

  const groups = TECH_CATEGORY_ORDER.map((category) => ({
    key: category,
    ...TECH_CATEGORY_META[category],
    items: techStack.filter(
      (technology) => technology.category === category,
    ),
  })).filter((group) => group.items.length > 0)

  const aiTechnologies = techStack.filter(
    (technology) => technology.category === 'ai',
  )

  return (
    <section className="page stack-page">
      <SectionHeading
        eyebrow="Stack tecnológico"
        title="Tecnologías y experiencia"
        description="Herramientas de soporte, desarrollo, datos e inteligencia artificial, respaldadas por experiencia laboral real."
      />

      <section className="stack-section" aria-labelledby="stack-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Tecnologías</span>
            <h2 id="stack-title">Herramientas que utilizamos</h2>
          </div>
          <p>
            Herramientas de soporte, desarrollo web, datos e inteligencia
            artificial.
          </p>
        </div>

        {techStack.length === 0 ? (
          <EmptyState title="Muy pronto habrá tecnologías publicadas." />
        ) : (
          <div className="tech-groups">
            {groups.map((group) => (
              <div className="tech-group" key={group.key}>
                <div className="tech-group__header">
                  <h3>{group.label}</h3>
                  <Badge>{group.items.length}</Badge>
                </div>
                <p className="tech-group__description">{group.description}</p>
                <div className="tech-grid">
                  {group.items.map((technology) => (
                    <TechnologyCard
                      key={technology.id}
                      technology={technology}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {aiTechnologies.length > 0 && (
        <section className="ai-panel" aria-labelledby="ai-title">
          <div className="ai-panel__intro">
            <span className="eyebrow">Inteligencia artificial</span>
            <h2 id="ai-title">Herramientas de IA utilizadas</h2>
            <p>
              Inteligencia artificial aplicada al desarrollo, al soporte y a la
              experiencia del portafolio.
            </p>
          </div>

          <div className="ai-panel__grid">
            {aiTechnologies.map((technology) => (
              <TechnologyCard key={technology.id} technology={technology} />
            ))}
          </div>
        </section>
      )}

      <section className="stack-section" aria-labelledby="timeline-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Experiencia</span>
            <h2 id="timeline-title">Experiencia laboral</h2>
          </div>
          <p>La experiencia laboral que respalda cada herramienta del stack.</p>
        </div>

        <ExperienceTimeline
          experiences={workExperiences}
          profiles={profiles}
        />
      </section>
    </section>
  )
}

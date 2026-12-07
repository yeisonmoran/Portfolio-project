import { ExperienceTimeline } from '../components/stack/ExperienceTimeline.jsx'
import { StudyCard } from '../components/stack/StudyCard.jsx'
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
  buildTimeline,
} from '../data/stack.js'
import { usePortfolio } from '../hooks/usePortfolio.js'

export function StackPage() {
  const { portfolio, status, error, reload } = usePortfolio()

  if (status === 'loading') {
    return <Loader label="Cargando stack y estudios..." />
  }

  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const techStack = portfolio?.techStack ?? []
  const education = portfolio?.education ?? []
  const experiences = portfolio?.experiences ?? []
  const profiles = portfolio?.profiles ?? []

  // La formación de la tabla education se incorpora al timeline mediante una
  // función pura para no repetir la mezcla dentro del componente.
  const timelineExperiences = buildTimeline(experiences, education)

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
        eyebrow="Stack y estudios"
        title="Tecnologías, formación y trayectoria"
        description="Herramientas del equipo, formación académica y la trayectoria que explica cómo llegamos hasta aquí."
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

      <section className="stack-section" aria-labelledby="studies-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Estudios</span>
            <h2 id="studies-title">Formación académica</h2>
          </div>
          <p>La formación académica de los integrantes del equipo.</p>
        </div>

        {education.length === 0 ? (
          <EmptyState title="Muy pronto habrá estudios publicados." />
        ) : (
          <div className="study-grid">
            {education.map((study) => (
              <StudyCard
                key={study.id}
                study={study}
                profiles={profiles}
              />
            ))}
          </div>
        )}
      </section>

      <section className="stack-section" aria-labelledby="timeline-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Trayectoria</span>
            <h2 id="timeline-title">Tres tipos de experiencia</h2>
          </div>
          <p>
            Experiencia laboral, proyectos propios y formación académica de cada
            integrante.
          </p>
        </div>

        <ExperienceTimeline
          experiences={timelineExperiences}
          profiles={profiles}
        />
      </section>
    </section>
  )
}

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
import { TECH_CATEGORY_META, TECH_CATEGORY_ORDER } from '../data/stack.js'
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

  // La formación vive en su propia tabla; se incorpora al timeline como tipo
  // "education" para que siempre estén representados los tres tipos.
  const timelineExperiences = experiences.some(
    (experience) => experience.type === 'education',
  )
    ? experiences
    : [
        ...experiences,
        ...education.map((study) => ({
          id: `education-${study.id}`,
          type: 'education',
          period: study.period,
          role: study.degree,
          organization: study.institution,
          description: study.description ?? '',
          achievements: [],
        })),
      ]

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
        description="Herramientas con las que trabajo, formación académica y las tres etapas que explican cómo llegué hasta aquí."
      />

      <section className="stack-section" aria-labelledby="stack-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Tecnologías</span>
            <h2 id="stack-title">Herramientas que utilizo</h2>
          </div>
          <p>
            Organizadas por área para mostrar el soporte, la interfaz, la API y
            la base de datos.
          </p>
        </div>

        {techStack.length === 0 ? (
          <EmptyState
            title="Todavía no hay tecnologías registradas."
            description="Carga el seed de Supabase para ver el stack."
          />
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
              La IA no se presenta como un adorno: se integra desde el backend,
              con contexto del portafolio y reglas claras para responder.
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
          <p>La formación que sostiene las decisiones técnicas del proyecto.</p>
        </div>

        {education.length === 0 ? (
          <EmptyState
            title="Todavía no hay estudios registrados."
            description="Agrega la formación en la tabla education."
          />
        ) : (
          <div className="study-grid">
            {education.map((study) => (
              <StudyCard key={study.id} study={study} />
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
            Una línea de tiempo para separar el trabajo, los proyectos propios y
            la formación.
          </p>
        </div>

        <ExperienceTimeline experiences={timelineExperiences} />
      </section>
    </section>
  )
}

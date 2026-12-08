import { EducationTimeline } from '../components/stack/EducationTimeline.jsx'
import { ExperienceTimeline } from '../components/stack/ExperienceTimeline.jsx'
import { TechnologyCard } from '../components/stack/TechnologyCard.jsx'
import {
  EmptyState,
  ErrorMessage,
  Loader,
} from '../components/ui/Feedback.jsx'
import { SectionHeading } from '../components/ui/SectionHeading.jsx'
import { getFeaturedTechnologies } from '../data/stack.js'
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
  const education = portfolio?.education ?? []
  const profiles = portfolio?.profiles ?? []

  // La vista muestra tres tarjetas principales, las herramientas de IA,
  // las experiencias laborales y los estudios. Los proyectos personales
  // quedan fuera del timeline laboral.
  const featuredTechnologies = getFeaturedTechnologies(techStack)
  const aiTechnologies = techStack.filter(
    (technology) => technology.category === 'ai',
  )
  const workExperiences = experiences.filter(
    (experience) => experience.type === 'work',
  )

  return (
    <section className="page stack-page">
      <SectionHeading
        eyebrow="Stack tecnológico"
        title="Tecnologías y experiencia"
        description="La base técnica del portafolio: frontend, backend, base de datos e inteligencia artificial, junto con la experiencia laboral que la respalda."
      />

      <section className="stack-section" aria-labelledby="stack-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Tecnologías</span>
            <h2 id="stack-title">Stack principal</h2>
          </div>
          <p>
            Tres tecnologías con sus imágenes: interfaz, servidor y
            persistencia.
          </p>
        </div>

        {featuredTechnologies.length === 0 ? (
          <EmptyState title="Muy pronto habrá tecnologías publicadas." />
        ) : (
          <div className="tech-grid">
            {featuredTechnologies.map((technology) => (
              <TechnologyCard key={technology.id} technology={technology} />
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

      <section className="stack-section" aria-labelledby="education-title">
        <div className="stack-section__header">
          <div>
            <span className="eyebrow">Formación</span>
            <h2 id="education-title">Estudios y certificaciones</h2>
          </div>
          <p>
            La formación académica que complementa la experiencia y el stack
            técnico.
          </p>
        </div>

        <EducationTimeline education={education} profiles={profiles} />
      </section>
    </section>
  )
}

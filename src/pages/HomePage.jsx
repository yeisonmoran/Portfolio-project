import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/projects/ProjectCard.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import {
  EmptyState,
  ErrorMessage,
  Loader,
} from '../components/ui/Feedback.jsx'
import { ValueCard } from '../components/value/ValueCard.jsx'
import { ROUTES } from '../data/navigation.js'
import { usePortfolio } from '../hooks/usePortfolio.js'

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function HomePage() {
  const { portfolio, status, error, reload } = usePortfolio()

  if (status === 'loading') {
    return <Loader label="Cargando presentación..." />
  }

  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const profile = portfolio?.profile
  const projects = portfolio?.projects ?? []
  const techStack = portfolio?.techStack ?? []
  const experiences = portfolio?.experiences ?? []
  const education = portfolio?.education ?? []
  const valuePropositions = portfolio?.valuePropositions ?? []

  const fullName = profile?.fullName || 'Tu nombre profesional'
  const headline =
    profile?.headline || 'Desarrollo web, APIs e inteligencia artificial'
  const bio =
    profile?.bio ||
    'Este espacio reúne proyectos, tecnologías y la forma en que trabajo. Configura el perfil en Supabase para mostrar tu información real.'

  const featuredProjects = projects.filter((project) => project.featured)
  const showcaseProjects = (
    featuredProjects.length > 0 ? featuredProjects : projects
  ).slice(0, 3)

  const services = valuePropositions
    .filter((item) => item.category === 'service')
    .slice(0, 3)

  const previewTechnologies = techStack.slice(0, 10)
  const initials = getInitials(fullName)

  return (
    <div className="page home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <span className="eyebrow">Portafolio profesional</span>
          <h1 id="home-title">{fullName}</h1>
          <p className="home-hero__headline">{headline}</p>
          <p className="home-hero__bio">{bio}</p>

          <div className="home-hero__actions">
            <Link className="button button--primary" to={ROUTES.projects}>
              Ver proyectos
            </Link>
            <Link
              className="button button--secondary"
              to={`${ROUTES.value}#contacto`}
            >
              Hablemos
            </Link>
          </div>

          <div className="home-hero__links">
            {profile?.location && <Badge>{profile.location}</Badge>}
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`}>
                Correo <span aria-hidden="true">↗</span>
              </a>
            )}
            {profile?.phone && (
              <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}>
                Teléfono <span aria-hidden="true">↗</span>
              </a>
            )}
            {profile?.cvUrl && (
              <a href={profile.cvUrl} target="_blank" rel="noreferrer">
                Ver CV <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        <div className="home-hero__panel">
          <div className="home-monogram" aria-hidden="true">
            {initials || 'P'}
          </div>

          <dl className="home-stats">
            <div>
              <dt>Proyectos</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>Tecnologías</dt>
              <dd>{techStack.length}</dd>
            </div>
            <div>
              <dt>Experiencias</dt>
              <dd>{experiences.length}</dd>
            </div>
            <div>
              <dt>Estudios</dt>
              <dd>{education.length}</dd>
            </div>
          </dl>

          <p className="home-hero__panel-note">
            Datos cargados desde Supabase y servidos por la API de Express.
          </p>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-projects-title">
        <div className="home-section__header">
          <div>
            <span className="eyebrow">Trabajo</span>
            <h2 id="home-projects-title">Proyectos destacados</h2>
          </div>
          <div className="home-section__aside">
            <p>
              Una muestra del catálogo completo: filtros por categoría y
              tecnología, paginación y detalle lateral.
            </p>
            <Link className="home-section__link" to={ROUTES.projects}>
              Ver los {projects.length} proyectos{' '}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {showcaseProjects.length === 0 ? (
          <EmptyState
            title="Todavía no hay proyectos registrados."
            description="Carga el seed de Supabase o agrega proyectos en la tabla projects."
          />
        ) : (
          <div className="home-projects">
            {showcaseProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                to={`${ROUTES.projects}?proyecto=${encodeURIComponent(project.slug)}`}
              />
            ))}
          </div>
        )}
      </section>

      <section className="home-section" aria-labelledby="home-stack-title">
        <div className="home-section__header">
          <div>
            <span className="eyebrow">Stack</span>
            <h2 id="home-stack-title">Con qué construyo</h2>
          </div>
          <div className="home-section__aside">
            <p>
              Herramientas para el soporte, la interfaz, la API, la
              persistencia y la integración de inteligencia artificial.
            </p>
            <Link className="home-section__link" to={ROUTES.stack}>
              Ver stack y estudios <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {previewTechnologies.length === 0 ? (
          <EmptyState
            title="Todavía no hay tecnologías registradas."
            description="Carga el seed de Supabase para ver el stack."
          />
        ) : (
          <ul className="home-tech-list" aria-label="Tecnologías principales">
            {previewTechnologies.map((technology) => (
              <li className="home-tech-chip" key={technology.id}>
                {technology.icon ? (
                  <img
                    src={technology.icon}
                    alt=""
                    width="22"
                    height="22"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="home-tech-chip__fallback" aria-hidden="true">
                    {getInitials(technology.name)}
                  </span>
                )}
                <span>{technology.name}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {services.length > 0 && (
        <section
          className="home-section"
          aria-labelledby="home-services-title"
        >
          <div className="home-section__header">
            <div>
              <span className="eyebrow">Servicios</span>
              <h2 id="home-services-title">Cómo puedo ayudarte</h2>
            </div>
            <div className="home-section__aside">
              <p>
                Soporte TI, aplicaciones web, APIs y asistentes con IA pensados
                desde el problema del cliente.
              </p>
              <Link className="home-section__link" to={ROUTES.value}>
                Ver propuesta de valor <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="home-services">
            {services.map((service, index) => (
              <ValueCard
                key={service.id}
                item={service}
                index={index}
                tone="service"
              />
            ))}
          </div>
        </section>
      )}

      <section className="home-cta" aria-labelledby="home-cta-title">
        <div>
          <span className="eyebrow">Siguiente paso</span>
          <h2 id="home-cta-title">
            ¿Tienes un proyecto o una idea por construir?
          </h2>
          <p>
            Cuéntame qué necesitas o conversa con el asistente para conocer
            mejor el portafolio.
          </p>
        </div>
        <div className="home-cta__actions">
          <Link
            className="button button--primary"
            to={`${ROUTES.value}#contacto`}
          >
            Cuéntame tu proyecto
          </Link>
          <Link className="button button--secondary" to={ROUTES.chat}>
            Probar el asistente IA
          </Link>
        </div>
      </section>
    </div>
  )
}

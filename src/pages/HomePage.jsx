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

// Toma la primera letra de cada palabra y devuelve máximo dos.
// "Bayron Daniel Saldana" -> "BD". Se usa cuando no hay foto.
function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// La API devuelve "profiles" (todos) y "profile" (el primero, por
// compatibilidad). Si por alguna razón falta "profiles", usamos "profile".
function getProfiles(portfolio) {
  if (portfolio?.profiles?.length > 0) return portfolio.profiles
  return portfolio?.profile ? [portfolio.profile] : []
}

// Avatar reutilizable para el hero y para las tarjetas del equipo.
// Si el perfil tiene avatarUrl muestra la foto; si no, las iniciales.
function MemberAvatar({ member, small = false }) {
  const sizeClass = small ? ' home-monogram--sm' : ''
  const baseClass = `home-monogram${sizeClass}`

  if (member.avatarUrl) {
    return (
      <img
        className={`${baseClass} home-monogram--img`}
        src={member.avatarUrl}
        alt={member.fullName}
        width={small ? 44 : 64}
        height={small ? 44 : 64}
        loading="lazy"
      />
    )
  }

  return (
    <div className={baseClass} aria-hidden="true">
      {getInitials(member.fullName)}
    </div>
  )
}

export function HomePage() {
  const { portfolio, status, error, reload } = usePortfolio()

  // Mientras la API responde se muestra un loader y, si falla, un mensaje
  // con botón para reintentar. Así la página nunca queda en blanco.
  if (status === 'loading') {
    return <Loader label="Cargando presentación..." />
  }

  if (status === 'error') {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const profiles = getProfiles(portfolio)
  const projects = portfolio?.projects ?? []
  const techStack = portfolio?.techStack ?? []
  const experiences = portfolio?.experiences ?? []
  const education = portfolio?.education ?? []
  const valuePropositions = portfolio?.valuePropositions ?? []

  // Con dos o más integrantes el título los une con "&". Si solo hay uno,
  // se usa su nombre y su titular.
  const teamTitle =
    profiles.length > 1
      ? profiles.map((p) => p.fullName).join(' & ')
      : profiles[0]?.fullName || 'Portafolio profesional'

  const teamHeadline =
    profiles.length > 1
      ? 'Soporte TI, Infraestructura y Desarrollo Web Full Stack'
      : profiles[0]?.headline || 'Desarrollo web, APIs e inteligencia artificial'

  // Se muestran los proyectos marcados como destacados. Si ninguno lo está,
  // se usan los primeros del catálogo para no dejar la sección vacía.
  const featuredProjects = projects.filter((project) => project.featured)
  const showcaseProjects = (
    featuredProjects.length > 0 ? featuredProjects : projects
  ).slice(0, 3)

  // Solo los servicios (no problemas, beneficios ni principios) y máximo 3.
  const services = valuePropositions
    .filter((item) => item.category === 'service')
    .slice(0, 3)

  // En Inicio se muestra una muestra corta del stack; la vista completa
  // está en /stack.
  const previewTechnologies = techStack.slice(0, 10)

  return (
    <div className="page home-page">
      {/* 1. Hero: nombres, titular, botones y métricas del portafolio. */}
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <span className="eyebrow">Portafolio profesional</span>
          <h1 id="home-title">{teamTitle}</h1>
          <p className="home-hero__headline">{teamHeadline}</p>
          <p className="home-hero__bio">
            Equipo de desarrollo y tecnología enfocado en crear aplicaciones web
            modernas, APIs seguras, soporte técnico e integración con
            inteligencia artificial.
          </p>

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
        </div>

        <div className="home-hero__panel">
          {/* Un avatar por integrante; si no hay foto, se muestran sus iniciales. */}
          <div className="home-avatars-row">
            {profiles.map((member) => (
              <div className="home-avatar-badge" key={member.id}>
                {member.avatarUrl ? (
                  <img
                    src={member.avatarUrl}
                    alt={`Foto de ${member.fullName}`}
                    className="home-avatar__img"
                  />
                ) : (
                  <span className="home-avatar__initials">
                    {member.initials || getInitials(member.fullName)}
                  </span>
                )}
              </div>
            ))}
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

      {/* Tarjetas del equipo: una por cada fila de la tabla profiles. */}
      {profiles.length > 0 && (
        <section className="home-section" aria-labelledby="home-team-title">
          <div className="home-section__header">
            <div>
              <span className="eyebrow">Equipo</span>
              <h2 id="home-team-title">Perfiles profesionales</h2>
            </div>
          </div>

          <div className="home-team-grid">
            {profiles.map((member) => (
              <article className="home-member-card" key={member.id}>
                <div className="home-member-card__top">
                  <MemberAvatar member={member} small />
                  <div>
                    <h3 className="home-member-card__name">{member.fullName}</h3>
                    <p className="home-member-card__headline">
                      {member.headline}
                    </p>
                  </div>
                </div>

                <p className="home-member-card__bio">{member.bio}</p>

                <div className="home-hero__links">
                  {member.location && <Badge>{member.location}</Badge>}
                  {member.githubUrl && (
                    <a href={member.githubUrl} target="_blank" rel="noreferrer">
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {member.email && (
                    <a href={`mailto:${member.email}`}>
                      Correo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {member.phone && (
                    <a href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}>
                      Teléfono <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {member.cvUrl && (
                    <a href={member.cvUrl} target="_blank" rel="noreferrer">
                      Ver CV <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 2. Proyectos destacados: se reutiliza ProjectCard. */}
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

      {/* 3. Muestra del stack: nombre e icono de cada tecnología. */}
      <section className="home-section" aria-labelledby="home-stack-title">
        <div className="home-section__header">
          <div>
            <span className="eyebrow">Stack</span>
            <h2 id="home-stack-title">Con qué construimos</h2>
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

      {/* 4. Servicios: solo aparece si hay tarjetas de categoría "service". */}
      {services.length > 0 && (
        <section
          className="home-section"
          aria-labelledby="home-services-title"
        >
          <div className="home-section__header">
            <div>
              <span className="eyebrow">Servicios</span>
              <h2 id="home-services-title">Cómo podemos ayudarte</h2>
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

      {/* 5. CTA final: contacto y chat. */}
      <section className="home-cta" aria-labelledby="home-cta-title">
        <div>
          <span className="eyebrow">Siguiente paso</span>
          <h2 id="home-cta-title">
            ¿Tienes un proyecto o una idea por construir?
          </h2>
          <p>
            Cuéntanos qué necesitas o conversa con el asistente para conocer
            mejor el portafolio.
          </p>
        </div>
        <div className="home-cta__actions">
          <Link
            className="button button--primary"
            to={`${ROUTES.value}#contacto`}
          >
            Cuéntanos tu proyecto
          </Link>
          <Link className="button button--secondary" to={ROUTES.chat}>
            Probar el asistente IA
          </Link>
        </div>
      </section>
    </div>
  )
}

import { ContactForm } from '../components/contact/ContactForm.jsx'
import { ValueCta } from '../components/value/ValueCta.jsx'
import { ValueSection } from '../components/value/ValueSection.jsx'
import { ValueSpotlight } from '../components/value/ValueSpotlight.jsx'
import { ValueTechSection } from '../components/value/ValueTechSection.jsx'
import {
  EmptyState,
  ErrorMessage,
  Loader,
} from '../components/ui/Feedback.jsx'
import { SectionHeading } from '../components/ui/SectionHeading.jsx'
import { getValueItems } from '../data/value.js'
import { usePortfolio } from '../hooks/usePortfolio.js'

export function ValuePropositionPage() {
  const { portfolio, status, error, reload } = usePortfolio()
  const propositions = portfolio?.valuePropositions ?? []
  const techStack = portfolio?.techStack ?? []

  const services = getValueItems(propositions, 'service')
  const problems = getValueItems(propositions, 'problem')
  const benefits = getValueItems(propositions, 'benefit')
  const principles = getValueItems(propositions, 'principle')

  return (
    <section className="page value-page">
      <SectionHeading
        eyebrow="Propuesta de valor"
        title="Soporte TI y soluciones web para problemas reales"
        description="Combinamos soporte técnico, interfaces, APIs e inteligencia artificial para resolver necesidades concretas y mantener la operación en marcha."
      />

      <ValueSpotlight />

      {status === 'loading' && (
        <Loader label="Cargando servicios y tecnologías..." />
      )}

      {status === 'error' && (
        <ErrorMessage message={error} onRetry={reload} />
      )}

      {status === 'success' && (
        <>
          {propositions.length === 0 && techStack.length === 0 && (
            <EmptyState
              title="Todavía no hay contenido de propuesta de valor."
              description="Carga el seed de Supabase para ver servicios, problemas y beneficios."
            />
          )}

          {services.length > 0 && (
            <ValueSection
              id="servicios"
              eyebrow="Servicios"
              title="Qué podemos hacer por ti"
              description="Soluciones pensadas desde la necesidad del negocio, no solo desde la tecnología."
              items={services}
              tone="service"
            />
          )}

          {problems.length > 0 && (
            <ValueSection
              id="problemas"
              eyebrow="Problemas"
              title="Qué podemos ayudarte a resolver"
              description="Puntos donde una solución técnica bien diseñada suele marcar la diferencia."
              items={problems}
              tone="problem"
            />
          )}

          <ValueTechSection technologies={techStack} />

          {benefits.length > 0 && (
            <ValueSection
              id="beneficios"
              eyebrow="Beneficios"
              title="Qué obtiene tu proyecto"
              description="Menos fricción operativa y una base clara para seguir creciendo."
              items={benefits}
              tone="benefit"
            />
          )}
        </>
      )}

      <ValueCta />

      <section
        id="contacto"
        className="contact-layout value-contact"
        aria-labelledby="value-contact-title"
      >
        <div className="contact-intro">
          <span className="eyebrow">Contacto</span>
          <h2 id="value-contact-title">Hablemos de tu proyecto</h2>
          <p className="contact-intro__lead">
            Cuéntanos qué necesitas y qué problema quieres resolver. Con esa
            información podemos proponerte un alcance inicial.
          </p>

          {principles.length > 0 && (
            <div className="contact-intro__principles">
              <h3>Principios de trabajo</h3>
              <ol className="value-list" aria-label="Principios de trabajo">
                {principles.map((principle, index) => (
                  <li className="value-card" key={principle.id}>
                    <span className="value-card__number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4>{principle.title}</h4>
                      <p>{principle.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="contact-process">
            <h3>Qué ocurre al enviar</h3>
            <ol>
              <li>
                <span aria-hidden="true">1</span>
                <p>
                  <strong>React valida</strong> los campos en el navegador y
                  muestra los errores junto a cada input.
                </p>
              </li>
              <li>
                <span aria-hidden="true">2</span>
                <p>
                  <strong>Express repite la validación</strong> antes de tocar
                  la base de datos.
                </p>
              </li>
              <li>
                <span aria-hidden="true">3</span>
                <p>
                  <strong>Supabase guarda</strong> el mensaje en
                  contact_messages y la interfaz muestra la confirmación.
                </p>
              </li>
            </ol>
          </div>
        </div>

        <ContactForm />
      </section>
    </section>
  )
}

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
            <EmptyState title="Muy pronto habrá contenido disponible." />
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

          {principles.length > 0 && (
            <ValueSection
              id="principios"
              eyebrow="Principios"
              title="Cómo trabajamos"
              description="Criterios que aplicamos en cada proyecto, desde la primera conversación hasta la entrega."
              items={principles}
              tone="principle"
            />
          )}
        </>
      )}

      <ValueCta />
    </section>
  )
}

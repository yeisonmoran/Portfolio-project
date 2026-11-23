import { Link } from 'react-router-dom'

export function ValueCta() {
  return (
    <section className="value-cta" aria-labelledby="value-cta-title">
      <div className="value-cta__copy">
        <span className="eyebrow">Siguiente paso</span>
        <h2 id="value-cta-title">
          ¿Tienes un problema técnico o una idea por construir?
        </h2>
        <p>
          Cuéntanos qué necesitas. Podemos convertirlo en una solución de
          soporte, una aplicación o una primera versión funcional.
        </p>
      </div>

      <div className="value-cta__actions">
        <a className="button button--primary" href="#contacto">
          Hablemos de tu proyecto
        </a>
        <Link className="button button--secondary" to="/proyectos">
          Ver proyectos
        </Link>
      </div>
    </section>
  )
}

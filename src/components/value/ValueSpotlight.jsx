import { Link } from 'react-router-dom'
import { ROUTES } from '../../data/navigation.js'

export function ValueSpotlight() {
  return (
    <section
      className="value-spotlight"
      aria-labelledby="value-spotlight-title"
    >
      <div className="value-spotlight__copy">
        <span className="eyebrow">Cómo aportamos</span>
        <h2 id="value-spotlight-title">
          De la necesidad a una solución mantenible
        </h2>
        <p>
          Trabajamos desde el problema: entendemos el flujo, definimos el
          alcance y construimos una solución con soporte, interfaz, API,
          validaciones y una base de datos coherente.
        </p>
        <div className="value-spotlight__actions">
          <a className="button button--primary" href="#servicios">
            Explorar servicios
          </a>
          <Link
            className="button button--secondary"
            to={`${ROUTES.chat}#contacto`}
          >
            Hablemos
          </Link>
        </div>
      </div>

      <ol className="value-steps" aria-label="Etapas de trabajo">
        <li>
          <span className="value-steps__number" aria-hidden="true">
            01
          </span>
          <div>
            <strong>Entender</strong>
            <p>Necesidad, usuarios y alcance del proyecto.</p>
          </div>
        </li>
        <li>
          <span className="value-steps__number" aria-hidden="true">
            02
          </span>
          <div>
            <strong>Construir</strong>
            <p>Interfaz, API y persistencia con responsabilidades claras.</p>
          </div>
        </li>
        <li>
          <span className="value-steps__number" aria-hidden="true">
            03
          </span>
          <div>
            <strong>Validar</strong>
            <p>Pruebas de flujo, errores controlados y revisión responsive.</p>
          </div>
        </li>
      </ol>
    </section>
  )
}

import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow">404</span>
      <h1>Página no encontrada</h1>
      <p className="muted">La ruta que buscas no existe o fue movida.</p>
      <Link className="button button--primary" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}

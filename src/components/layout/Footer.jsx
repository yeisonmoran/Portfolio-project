import { Link } from 'react-router-dom'
import { ROUTES } from '../../data/navigation.js'

const currentYear = new Date().getFullYear()

export function Footer({ brand, items = [], technologies = [] }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link
              className="site-brand site-brand--footer"
              to={ROUTES.home}
              aria-label={`${brand.name}, ir al inicio`}
            >
              <span className="site-brand__mark" aria-hidden="true">
                {brand.initials}
              </span>
              <span className="site-brand__copy">
                <span className="site-brand__name">{brand.name}</span>
                <span className="site-brand__tagline">{brand.tagline}</span>
              </span>
            </Link>
            <p className="site-footer__description">{brand.description}</p>
          </div>

          <nav
            className="site-footer__nav"
            aria-label="Navegación del pie de página"
          >
            <h2 className="site-footer__title">Explorar</h2>
            <ul className="footer-nav-list">
              {items.map((item) => (
                <li key={item.to}>
                  <Link className="footer-nav-link" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__stack">
            <h2 className="site-footer__title">Construido con</h2>
            <ul className="footer-tech-list">
              {technologies.map((technology) => (
                <li className="footer-tech" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {currentYear} {brand.name}. Todos los derechos reservados.
          </p>
          <p className="site-footer__note">
            Diseñado y desarrollado con React.
          </p>
        </div>
      </div>
    </footer>
  )
}

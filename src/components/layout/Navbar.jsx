import { Link, NavLink } from 'react-router-dom'
import { ROUTES } from '../../data/navigation.js'

export function Navbar({
  items = [],
  cta = null,
  isOpen = false,
  onToggle,
  onNavigate,
}) {
  const closeMenu = () => {
    onNavigate?.()
  }

  return (
    <>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="main-navigation"
        aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        onClick={onToggle}
      >
        <span
          className={`nav-toggle__icon${isOpen ? ' nav-toggle__icon--open' : ''}`}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>
        <span>{isOpen ? 'Cerrar' : 'Menú'}</span>
      </button>

      <nav
        id="main-navigation"
        className={`site-nav${isOpen ? ' site-nav--open' : ''}`}
        aria-label="Navegación principal"
      >
        <ul className="nav-list">
          {items.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === ROUTES.home}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' nav-link--active' : ''}`
                }
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {cta && (
          <Link className="nav-cta" to={cta.to} onClick={closeMenu}>
            {cta.label}
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </>
  )
}

import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../data/navigation.js'
import { HEADER_CTA, SITE_IDENTITY } from '../../data/site.js'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'

export function MainLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // Si la ruta trae un ancla (por ejemplo /chat#contacto), se lleva el foco
    // visual a esa sección; si no, se vuelve al inicio de la página.
    if (hash) {
      const target = document.getElementById(hash.slice(1))

      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <Header brand={SITE_IDENTITY} items={NAV_ITEMS} cta={HEADER_CTA} />
      <main id="main-content" className="site-main">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer brand={SITE_IDENTITY} items={NAV_ITEMS} />
    </div>
  )
}

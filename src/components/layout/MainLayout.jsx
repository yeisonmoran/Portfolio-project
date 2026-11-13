import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../data/navigation.js'
import {
  FOOTER_TECHNOLOGIES,
  HEADER_CTA,
  SITE_IDENTITY,
} from '../../data/site.js'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'

export function MainLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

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
      <Footer
        brand={SITE_IDENTITY}
        items={NAV_ITEMS}
        technologies={FOOTER_TECHNOLOGIES}
      />
    </div>
  )
}

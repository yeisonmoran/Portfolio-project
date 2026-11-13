import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../data/navigation.js'
import { Navbar } from './Navbar.jsx'

export function Header({ brand, items = [], cta = null }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const handleToggle = () => {
    setIsMenuOpen((isOpen) => !isOpen)
  }

  const handleNavigate = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          className="site-brand"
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

        <Navbar
          items={items}
          cta={cta}
          isOpen={isMenuOpen}
          onToggle={handleToggle}
          onNavigate={handleNavigate}
        />
      </div>
    </header>
  )
}

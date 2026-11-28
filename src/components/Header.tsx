import { useState, useEffect } from 'react'
import { Link } from './Link'

const navItems = [
  { href: '#games', label: 'Games' },
  { href: '#characters', label: 'Characters' },
  { href: '#lore', label: 'Lore' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      role="banner"
    >
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Zelda Fan Page — Home">
          <span className="logo-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 4 L6 26 L22 26 Z" stroke="currentColor" strokeWidth="2" fill="currentColor" strokeLinejoin="round"/>
              <path d="M14 10 L6 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M14 10 L22 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="logo-text zelda-font">Zelda Fan Page</span>
        </Link>

        <nav className={`nav ${mobileOpen ? 'open' : ''}`} role="navigation" aria-label="Main navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="nav-link" smooth>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="main-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="hamburger" aria-hidden="true">
            <span className={`bar ${mobileOpen ? 'open' : ''}`}></span>
            <span className={`bar ${mobileOpen ? 'open' : ''}`}></span>
            <span className={`bar ${mobileOpen ? 'open' : ''}`}></span>
          </span>
        </button>
      </div>
    </header>
  )
}
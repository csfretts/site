import { useState, useEffect } from 'react'
import { Link } from './Link'

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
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
        <Link to="/" className="logo" aria-label="My Site — Home">
          <span className="logo-mark" aria-hidden="true">MS</span>
          <span className="logo-text">My Site</span>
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
            <li>
              <Link to="#contact" className="btn btn-primary nav-cta" smooth>
                Get in Touch
              </Link>
            </li>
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
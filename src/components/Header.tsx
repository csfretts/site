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
            <svg width="28" height="28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logoTriforceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f1c40f"/>
                  <stop offset="50%" stopColor="#f39c12"/>
                  <stop offset="100%" stopColor="#e67e22"/>
                </linearGradient>
              </defs>
              {/* Top triangle (Wisdom) */}
              <polygon points="50,0 75,50 25,50" fill="url(#logoTriforceGrad)"/>
              {/* Bottom left (Courage) */}
              <polygon points="25,50 50,100 0,100" fill="url(#logoTriforceGrad)"/>
              {/* Bottom right (Power) */}
              <polygon points="75,50 100,100 50,100" fill="url(#logoTriforceGrad)"/>
              {/* Inner highlight triangles for depth */}
              <polygon points="50,7 72,49 28,49" fill="none" stroke="url(#logoTriforceGrad)" strokeWidth="2" opacity="0.6"/>
              <polygon points="28,49 50,93 7,93" fill="none" stroke="url(#logoTriforceGrad)" strokeWidth="2" opacity="0.6"/>
              <polygon points="72,49 93,93 50,93" fill="none" stroke="url(#logoTriforceGrad)" strokeWidth="2" opacity="0.6"/>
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
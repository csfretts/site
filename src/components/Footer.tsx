import { Link } from './Link'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Zelda Fan Page — Home">
              <span className="triforce triforce-small" aria-hidden="true">
                <div className="triforce-triangle top"></div>
                <div className="triforce-triangle bottom"></div>
                <div className="triforce-triangle bottom"></div>
              </span>
              <span className="footer-title zelda-font">Zelda Fan Page</span>
            </Link>
            <p className="footer-tagline">
              A fan-made tribute to The Legend of Zelda series.
              Not affiliated with Nintendo.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <h4 className="footer-nav-title">Explore</h4>
            <ul className="footer-links">
              <li><Link to="#games" smooth>Games</Link></li>
              <li><Link to="#characters" smooth>Characters</Link></li>
              <li><Link to="#lore" smooth>Lore</Link></li>
            </ul>
          </nav>

          <div className="footer-social-section">
            <h4 className="footer-nav-title">Community</h4>
            <div className="footer-social" role="list" aria-label="Community links">
              <a
                href="https://www.reddit.com/r/zelda/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="r/zelda on Reddit"
                role="listitem"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.84c.85.004 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.7 0 3.84-2.34 4.69-4.57 4.94.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12c0-5.52-4.48-10-10-10z"/>
                </svg>
              </a>
              <a
                href="https://www.zeldadungeon.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Zelda Dungeon"
                role="listitem"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
                </svg>
              </a>
              <a
                href="https://zelda.fandom.com/wiki/The_Legend_of_Zelda_Wiki"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Zelda Wiki"
                role="listitem"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.27z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="triforce triforce-tiny" aria-hidden="true">
            <div className="triforce-triangle top"></div>
            <div className="triforce-triangle bottom"></div>
            <div className="triforce-triangle bottom"></div>
          </div>
          <p className="copyright">
            © {year} Zelda Fan Page. Built with React, TypeScript & Vite.
            The Legend of Zelda © Nintendo.
          </p>
        </div>
      </div>
    </footer>
  )
}
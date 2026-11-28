import { Link } from './Link'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="badge" aria-label="Current status">Open to opportunities</span>
          <h1 id="hero-title" className="hero-title">
            Welcome to <span className="highlight">My Site</span>
          </h1>
          <p className="hero-subtitle">
            Software Engineer crafting accessible, performant web experiences.
            I build things that are both beautiful and usable.
          </p>
          <div className="hero-actions">
            <Link to="#projects" className="btn btn-primary" smooth>
              View Work
            </Link>
            <Link to="#contact" className="btn btn-secondary" smooth>
              Get in Touch
            </Link>
          </div>
          <div className="hero-social" role="list" aria-label="Social links">
            <a
              href="https://github.com/callafretts"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
              role="listitem"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/callafretts"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
              role="listitem"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="mailto:hello@callafretts.com"
              className="social-link"
              aria-label="Email"
              role="listitem"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="code-window">
            <div className="window-header">
              <div className="window-controls">
                <span className="control close"></span>
                <span className="control minimize"></span>
                <span className="control maximize"></span>
              </div>
              <div className="window-title">terminal</div>
            </div>
            <div className="code-content">
              <pre><code>{`const site = {
  name: "My Site",
  purpose: "Personal portfolio & blog",
  stack: ["React", "TypeScript", "Vite", "GitHub Pages"],
  status: "Live & growing"
};

site.sayHi(); // "Welcome!"`}</code></pre>
            </div>
          </div>
          <div className="floating-cards">
            <div className="float-card" style={{ animationDelay: '0s' }}>
              <span className="float-icon">⚡</span>
              <span>Performance</span>
            </div>
            <div className="float-card" style={{ animationDelay: '0.3s' }}>
              <span className="float-icon">♿</span>
              <span>Accessibility</span>
            </div>
            <div className="float-card" style={{ animationDelay: '0.6s' }}>
              <span className="float-icon">🎨</span>
              <span>Design Systems</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  )
}
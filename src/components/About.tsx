export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-header">
          <h2 id="about-title">About This Site</h2>
          <p>Built with modern tools, focused on performance and accessibility.</p>
        </div>
        <div className="about-grid">
          <article className="card about-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="23 4 12 19.27 1 4 1 13 12 22 23 13 23 4z"/>
              </svg>
            </div>
            <h3>Performance First</h3>
            <p>Optimized bundle sizes, lazy loading, and modern image formats ensure fast load times across all devices and network conditions.</p>
          </article>
          <article className="card about-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h3>Accessible by Default</h3>
            <p>Semantic HTML, proper ARIA labels, keyboard navigation, and WCAG AA compliance make this site usable for everyone.</p>
          </article>
          <article className="card about-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <path d="M8 21h8M12 17v4"/>
              </svg>
            </div>
            <h3>Responsive Design</h3>
            <p>Fluid layouts that adapt beautifully from mobile to desktop, with thoughtful breakpoints and touch-friendly interactions.</p>
          </article>
          <article className="card about-card">
            <div className="card-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <h3>Secure & Private</h3>
            <p>No tracking, no analytics, no cookies. Static hosting on GitHub Pages means fast, secure, and privacy-respecting delivery.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
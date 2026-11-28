import { Link } from './Link'

const projects = [
  {
    title: 'Design System',
    description: 'A comprehensive, accessible component library with React + TypeScript. Includes 50+ components, design tokens, and extensive documentation.',
    image: '🎨',
    tags: ['React', 'TypeScript', 'Storybook', 'Design Tokens'],
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Docs', href: 'https://example.com' }
    ],
    featured: true
  },
  {
    title: 'Real-time Dashboard',
    description: 'Analytics dashboard with live data streaming, customizable widgets, and collaborative features. Built for high-frequency data visualization.',
    image: '📊',
    tags: ['React', 'WebSockets', 'D3.js', 'Redux'],
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Demo', href: 'https://example.com' }
    ],
    featured: true
  },
  {
    title: 'CLI Toolkit',
    description: 'Developer productivity CLI with plugin architecture, auto-completion, and cross-platform support. 2k+ stars on GitHub.',
    image: '⚡',
    tags: ['Node.js', 'TypeScript', 'CLI', 'Oclif'],
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'npm', href: 'https://npmjs.com' }
    ],
    featured: false
  },
  {
    title: 'E-commerce Platform',
    description: 'Full-stack e-commerce solution with headless CMS integration, payment processing, and multi-currency support.',
    image: '🛒',
    tags: ['Next.js', 'PostgreSQL', 'Stripe', 'GraphQL'],
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Live', href: 'https://example.com' }
    ],
    featured: false
  },
  {
    title: 'Accessibility Audit Tool',
    description: 'Automated a11y testing integrated into CI/CD pipelines. Custom rules, visual regression testing, and detailed reporting.',
    image: '♿',
    tags: ['TypeScript', 'Playwright', 'axe-core', 'GitHub Actions'],
    links: [
      { label: 'GitHub', href: 'https://github.com' }
    ],
    featured: false
  },
  {
    title: 'Markdown Blog Engine',
    description: 'Static site generator optimized for technical writing. MDX support, syntax highlighting, RSS, and full-text search.',
    image: '📝',
    tags: ['Vite', 'MDX', 'TypeScript', 'Algolia'],
    links: [
      { label: 'GitHub', href: 'https://github.com' },
      { label: 'Demo', href: 'https://example.com' }
    ],
    featured: false
  }
]

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header">
          <h2 id="projects-title">Projects</h2>
          <p>A selection of things I've built — open source, side projects, and professional work.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className={`project-card card ${project.featured ? 'featured' : ''}`}>
              <div className="project-image" aria-hidden="true">
                <span className="project-emoji">{project.image}</span>
                {project.featured && <span className="featured-badge">Featured</span>}
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links.map((link) => (
                    <Link key={link.href} to={link.href} className="btn btn-ghost project-link" smooth={false} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
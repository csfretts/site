const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Tech Company',
    period: '2022 — Present',
    description: 'Leading frontend architecture for a high-scale web platform. Mentoring engineers, establishing design system patterns, and driving accessibility initiatives across the organization.',
    highlights: [
      'Reduced bundle size by 40% through code splitting and tree shaking',
      'Established component library used by 15+ product teams',
      'Achieved WCAG 2.1 AA compliance across core user flows'
    ],
    technologies: ['React', 'TypeScript', 'Storybook', 'Jest', 'Cypress']
  },
  {
    role: 'Software Engineer',
    company: 'Startup Inc.',
    period: '2020 — 2022',
    description: 'Full-stack development on a real-time collaboration platform. Built features from concept to production, collaborated with design on component specifications.',
    highlights: [
      'Implemented real-time presence system using WebSockets',
      'Designed and built reusable component library from scratch',
      'Improved Lighthouse scores from 65 to 95+'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker']
  },
  {
    role: 'Frontend Developer',
    company: 'Digital Agency',
    period: '2018 — 2020',
    description: 'Delivered custom websites and web applications for diverse clients. Focused on responsive design, cross-browser compatibility, and client communication.',
    highlights: [
      'Delivered 20+ projects on time and within budget',
      'Introduced modern build tooling and component-driven workflow',
      'Advocated for accessibility standards in client projects'
    ],
    technologies: ['Vue.js', 'Sass', 'Webpack', 'WordPress', 'GSAP']
  }
]

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-header">
          <h2 id="experience-title">Experience</h2>
          <p>Selected roles and highlights from my journey so far.</p>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article key={job.role} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <span className="marker-dot"></span>
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{job.role}</h3>
                    <p className="timeline-company">{job.company}</p>
                  </div>
                  <time className="timeline-period" dateTime={job.period}>{job.period}</time>
                </div>
                <p className="timeline-description">{job.description}</p>
                <ul className="timeline-highlights" role="list">
                  {job.highlights.map((highlight, i) => (
                    <li key={i}><span className="highlight-bullet" aria-hidden="true"></span>{highlight}</li>
                  ))}
                </ul>
                <div className="timeline-tech" aria-label="Technologies used">
                  {job.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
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
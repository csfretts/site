const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'Vue.js', level: 80 },
      { name: 'CSS/SCSS', level: 90 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Vite', level: 90 },
      { name: 'Storybook', level: 85 }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Go', level: 75 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Redis', level: 75 },
      { name: 'GraphQL', level: 80 },
      { name: 'REST APIs', level: 90 },
      { name: 'Docker', level: 80 },
      { name: 'AWS', level: 70 }
    ]
  },
  {
    category: 'Testing & Quality',
    skills: [
      { name: 'Jest', level: 90 },
      { name: 'React Testing Library', level: 90 },
      { name: 'Cypress', level: 85 },
      { name: 'Playwright', level: 80 },
      { name: 'ESLint/Prettier', level: 95 },
      { name: 'TypeScript Strict', level: 95 },
      { name: 'Husky', level: 85 },
      { name: 'CI/CD', level: 85 }
    ]
  },
  {
    category: 'Design & UX',
    skills: [
      { name: 'Figma', level: 80 },
      { name: 'Design Systems', level: 90 },
      { name: 'Accessibility (WCAG)', level: 95 },
      { name: 'Responsive Design', level: 95 },
      { name: 'Animation (Framer Motion)', level: 80 },
      { name: 'Prototyping', level: 75 }
    ]
  }
]

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-header">
          <h2 id="skills-title">Skills & Technologies</h2>
          <p>Tools and technologies I work with regularly.</p>
        </div>
        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="skill-category card">
              <h3 className="skill-category-title">{cat.category}</h3>
              <div className="skill-list" role="list" aria-label={`${cat.category} skills`}>
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="skill-item" role="listitem">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level" aria-label={`${skill.name} proficiency: ${skill.level}%`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${skill.name} proficiency`}>
                      <div className="skill-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
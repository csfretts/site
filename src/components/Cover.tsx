import { Link } from './Link'
import { BASE_URL } from '../lib/utils'

// Tri from Echoes of Wisdom - decorative side character
function Tri() {
  return (
    <div className="tri-character" aria-hidden="true">
      <img
        src={`${BASE_URL}tri-eow.png`}
        alt="Tri from Echoes of Wisdom"
        className="tri-image"
        loading="lazy"
      />
    </div>
  )
}

export function Cover() {
  return (
    <section className="cover" aria-labelledby="cover-title">
      <div className="cover-background" aria-hidden="true">
        <div className="hyrule-crest" aria-hidden="true">
          <svg viewBox="0 0 100 100" className="crest-svg">
            <defs>
              <linearGradient id="crestGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3"/>
                <stop offset="50%" stopColor="var(--accent-strong)" stopOpacity="0.5"/>
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.3"/>
              </linearGradient>
            </defs>
            {/* Loftwing / Bird */}
            <path d="M50 15 Q30 35 25 55 Q35 50 50 80 Q65 50 75 55 Q70 35 50 15" fill="url(#crestGradient)" stroke="var(--accent)" strokeWidth="1.5"/>
            {/* Wing details */}
            <path d="M35 45 Q40 42 45 45 Q40 48 35 45" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.6"/>
            <path d="M65 45 Q60 42 55 45 Q60 48 65 45" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.6"/>
            {/* Tail */}
            <path d="M50 80 Q45 85 50 90 Q55 85 50 80" fill="url(#crestGradient)" stroke="var(--accent)" strokeWidth="1.5"/>
            {/* Triforce on bird's chest */}
            <g transform="translate(42, 50) scale(0.4)">
              <polygon points="10,0 0,17.3 20,17.3" fill="var(--accent)" stroke="var(--accent-strong)" strokeWidth="0.5"/>
              <polygon points="0,17.3 20,17.3 10,34.6" fill="var(--accent)" stroke="var(--accent-strong)" strokeWidth="0.5"/>
              <polygon points="10,0 20,17.3 0,17.3" fill="none" stroke="var(--accent-strong)" strokeWidth="0.5" strokeDasharray="2,2"/>
            </g>
          </svg>
        </div>
        <div className="triforce-animation">
          <div className="triforce triforce-large">
            <div className="triforce-triangle top"></div>
            <div className="triforce-triangle bottom"></div>
            <div className="triforce-triangle bottom"></div>
          </div>
        </div>
        {/* Tri from Echoes of Wisdom - floating on the left side */}
        <Tri />
        <div className="particles" aria-hidden="true"></div>
        <div className="cover-pattern" aria-hidden="true"></div>
      </div>

      <div className="container cover-content">
        <div className="cover-text">
          <span className="cover-badge">🗡️ The Legend of Zelda</span>
          <h1 id="cover-title" className="cover-title zelda-font">
            Zelda Fan Page
          </h1>
          <p className="cover-subtitle">
            A tribute to the legendary series that defined adventure gaming.
            Explore Hyrule, meet its heroes, and uncover the lore.
          </p>
          <div className="cover-actions">
            <Link to="#games" className="btn btn-primary" smooth>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              Explore Games
            </Link>
            <Link to="#lore" className="btn btn-secondary" smooth>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
              </svg>
              Read Lore
            </Link>
          </div>
          <div className="cover-triforce" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="cover-triforce-svg">
              <defs>
                <linearGradient id="coverTriforceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f1c40f"/>
                  <stop offset="50%" stopColor="#f39c12"/>
                  <stop offset="100%" stopColor="#e67e22"/>
                </linearGradient>
              </defs>
              {/* Top triangle (Wisdom) */}
              <polygon points="50,0 75,50 25,50" fill="url(#coverTriforceGrad)"/>
              {/* Bottom left (Courage) */}
              <polygon points="25,50 50,100 0,100" fill="url(#coverTriforceGrad)"/>
              {/* Bottom right (Power) */}
              <polygon points="75,50 100,100 50,100" fill="url(#coverTriforceGrad)"/>
              {/* Inner highlight triangles for depth */}
              <polygon points="50,7 72,49 28,49" fill="none" stroke="url(#coverTriforceGrad)" strokeWidth="2" opacity="0.6"/>
              <polygon points="28,49 50,93 7,93" fill="none" stroke="url(#coverTriforceGrad)" strokeWidth="2" opacity="0.6"/>
              <polygon points="72,49 93,93 50,93" fill="none" stroke="url(#coverTriforceGrad)" strokeWidth="2" opacity="0.6"/>
            </svg>
            <span className="triforce-label">Courage • Wisdom • Power</span>
          </div>
        </div>
      </div>

      <div className="cover-scroll" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  )
}
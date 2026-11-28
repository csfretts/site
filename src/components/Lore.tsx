const loreSections = [
  {
    title: 'The Creation Myth',
    icon: '🌅',
    color: 'rupee-gold',
    content: `Three golden goddesses — Din, Nayru, and Farore — descended upon the chaos to create the world.
    Din shaped the land with her powerful arms, Nayru poured her wisdom to create law and order, and Farore created all life forms to uphold the law.
    As they departed, they left behind the Triforce — three golden triangles representing Power, Wisdom, and Courage — as proof of their divine authority.`
  },
  {
    title: 'The Triforce',
    icon: '🔺',
    color: 'rupee-gold',
    content: `The Triforce is the physical manifestation of the goddesses' power. It grants the wish of whoever touches it with a balanced heart.
    If the heart is unbalanced, the Triforce splits into its three components:
    <strong>Power</strong> (Din) — held by Ganondorf,
    <strong>Wisdom</strong> (Nayru) — held by Zelda,
    <strong>Courage</strong> (Farore) — held by Link.
    Only when united does it grant a true wish.`
  },
  {
    title: 'The Timeline Split',
    icon: '🕰️',
    color: 'rupee-blue',
    content: `Ocarina of Time created three distinct timelines based on Link's success or failure:
    <ul>
      <li><strong>Child Timeline:</strong> Link returns to childhood, warns Zelda → Majora's Mask → Twilight Princess</li>
      <li><strong>Adult Timeline:</strong> Link defeats Ganon as adult, leaves Hyrule → Wind Waker → Phantom Hourglass → Spirit Tracks</li>
      <li><strong>Downfall Timeline:</strong> Link falls to Ganon → A Link to the Past → Link's Awakening → Original Zelda games</li>
    </ul>
    Breath of the Wild and Tears of the Kingdom sit at the distant end, encompassing all timelines.`
  },
  {
    title: 'The Master Sword',
    icon: '⚔️',
    color: 'rupee-blue',
    content: `The Blade of Evil's Bane, forged by the goddess Hylia and tempered by the ancient sages.
    It repels evil, seals darkness, and chooses its wielder. Only those pure of heart and strong of spirit can draw it.
    In Skyward Sword, it originates as the Goddess Sword, inhabited by the spirit Fi, evolving through sacred flames into the Master Sword.`
  },
  {
    title: 'The Sheikah & Technology',
    icon: '👁️',
    color: 'rupee-purple',
    content: `The Sheikah are a mysterious ninja-like tribe sworn to protect the Royal Family of Hyrule.
    Their symbol — a stylized eye with a teardrop — appears on their technology.
    In ancient times (BotW/TotK), they built advanced tech: Guardians, Divine Beasts, Shrines, and the Sheikah Slate.
    Their downfall came from fear of their power, leading to the Yiga Clan split — those who still serve Ganon.`
  },
  {
    title: 'The Cycle of Reincarnation',
    icon: '🔄',
    color: 'rupee-red',
    content: `Demise, the primordial demon king, cursed Link and Zelda to an eternal battle:
    <q>An incarnation of my hatred shall ever follow your kind, dooming them to wander a blood-soaked sea of darkness for all time!</q>
    This explains why Link, Zelda, and Ganon appear across eras — not as the same individuals, but as reincarnated spirits bound by fate.
    Each era's Hero, Princess, and Villain echo the original struggle.`
  }
]

export function Lore() {
  return (
    <section id="lore" className="section" aria-labelledby="lore-title">
      <div className="container">
        <div className="section-header">
          <h2 id="lore-title" className="zelda-font">Lore & Mythology</h2>
          <p>Deep dive into the mythology that binds the Legend of Zelda together.</p>
        </div>
        <div className="lore-grid">
          {loreSections.map((section) => (
            <article key={section.title} className="lore-card card">
              <div className="lore-header">
                <span className={`lore-icon ${section.color}`} aria-hidden="true">
                  {section.icon}
                </span>
                <h3 className="lore-title zelda-font">{section.title}</h3>
              </div>
              <div className="lore-content" dangerouslySetInnerHTML={{ __html: section.content }} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
const games = [
  {
    title: 'The Legend of Zelda',
    year: 1986,
    console: 'NES',
    description: 'The original adventure that started it all. Explore Hyrule, collect the Triforce pieces, and rescue Princess Zelda.',
    image: '🗡️',
    color: 'rupee-gold',
    featured: true
  },
  {
    title: 'Zelda II: The Adventure of Link',
    year: 1987,
    console: 'NES',
    description: 'A bold departure with side-scrolling action and RPG elements. Link awakens the sleeping Princess Zelda.',
    image: '⚔️',
    color: 'rupee-red'
  },
  {
    title: 'A Link to the Past',
    year: 1991,
    console: 'SNES',
    description: 'The masterpiece that perfected the top-down formula. Light World and Dark World, Master Sword, and iconic dungeons.',
    image: '🏰',
    color: 'rupee-green',
    featured: true
  },
  {
    title: "Link's Awakening",
    year: 1993,
    console: 'Game Boy',
    description: 'A dreamlike adventure on Koholint Island. Marin, the Wind Fish, and one of gaming\'s most emotional endings.',
    image: '🐟',
    color: 'rupee-blue'
  },
  {
    title: 'Ocarina of Time',
    year: 1998,
    console: 'N64',
    description: 'The revolutionary 3D debut. Time travel, the Master Sword, and widely considered one of the greatest games ever made.',
    image: '🎵',
    color: 'rupee-gold',
    featured: true
  },
  {
    title: 'Majora\'s Mask',
    year: 2000,
    console: 'N64',
    description: 'Three days to save Termina. Darker, weirder, and deeply emotional. The mask system transforms gameplay completely.',
    image: '🌙',
    color: 'rupee-purple',
    featured: true
  },
  {
    title: 'The Wind Waker',
    year: 2002,
    console: 'GameCube',
    description: 'Cel-shaded seas and a vast ocean to explore. Toon Link\'s expressive adventure with unforgettable characters.',
    image: '🌊',
    color: 'rupee-blue'
  },
  {
    title: 'Twilight Princess',
    year: 2006,
    console: 'Wii / GameCube',
    description: 'Darker, realistic art style. Wolf form, Midna\'s partnership, and the epic scale of Hyrule in twilight.',
    image: '🐺',
    color: 'rupee-purple'
  },
  {
    title: 'Skyward Sword',
    year: 2011,
    console: 'Wii',
    description: 'Motion-controlled swordplay. The origin of the Master Sword and the eternal cycle of Demise\'s curse.',
    image: '☁️',
    color: 'rupee-green'
  },
  {
    title: 'A Link Between Worlds',
    year: 2013,
    console: '3DS',
    description: 'Top-down returns with wall-merging mechanics. Lorule mirrors Hyrule in this inventive sequel to ALttP.',
    image: '🎨',
    color: 'rupee-gold'
  },
  {
    title: 'Breath of the Wild',
    year: 2017,
    console: 'Switch / Wii U',
    description: 'Open-world revolution. Physics-based gameplay, climbing anywhere, and unprecedented freedom in Hyrule.',
    image: '🏔️',
    color: 'rupee-green',
    featured: true
  },
  {
    title: 'Tears of the Kingdom',
    year: 2023,
    console: 'Switch',
    description: 'Sequel expanding vertically with Sky Islands and Depths. Ultrahand, Fuse, and boundless creativity.',
    image: '☁️',
    color: 'rupee-gold',
    featured: true
  }
]

export function Games() {
  return (
    <section id="games" className="section" aria-labelledby="games-title">
      <div className="container">
        <div className="section-header">
          <h2 id="games-title" className="zelda-font">The Games</h2>
          <p>Every mainline adventure in the Legend of Zelda series, chronologically by release.</p>
        </div>
        <div className="games-grid">
          {games.map((game) => (
            <article
              key={game.title}
              className={`game-card card ${game.featured ? 'featured' : ''}`}
            >
              <div className="game-header">
                <span className={`game-icon ${game.color}`} aria-hidden="true">
                  {game.image}
                </span>
                <div className="game-meta">
                  <span className="game-year">{game.year}</span>
                  <span className="game-console">{game.console}</span>
                </div>
              </div>
              <h3 className="game-title zelda-font">{game.title}</h3>
              <p className="game-description">{game.description}</p>
              {game.featured && (
                <span className="featured-tag rupee-gold">⭐ Fan Favorite</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
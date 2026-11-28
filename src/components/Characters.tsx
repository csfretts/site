const characters = [
  {
    name: 'Link',
    title: 'Hero of Hyrule',
    description: 'The eternal protagonist, reincarnated across eras. Courageous, silent, and always clad in green. Wields the Master Sword and bears the Triforce of Courage.',
    traits: ['Triforce of Courage', 'Master Sword', 'Hylian Shield', 'Champion\'s Tunic'],
    games: ['Every mainline game'],
    color: 'rupee-green',
    icon: '🗡️'
  },
  {
    name: 'Princess Zelda',
    title: 'Bearer of Wisdom',
    description: 'The namesake princess, holder of the Triforce of Wisdom. Her role varies from damsel to warrior (Sheik, Tetra) to scholar. The light to Ganon\'s darkness.',
    traits: ['Triforce of Wisdom', 'Light Arrows', 'Royal Bloodline', 'Sealing Powers'],
    games: ['Most mainline games'],
    color: 'rupee-blue',
    icon: '👑'
  },
  {
    name: 'Ganondorf / Ganon',
    title: 'King of Evil',
    description: 'The primary antagonist, incarnation of Demise\'s hatred. Seeks the Triforce to conquer Hyrule. Transforms into the beast Ganon. Holds the Triforce of Power.',
    traits: ['Triforce of Power', 'Gerudo King', 'Demon King', 'Immortality'],
    games: ['Most mainline games'],
    color: 'rupee-red',
    icon: '🐗'
  },
  {
    name: 'Impa',
    title: 'Sheikah Guardian',
    description: 'Recurring mentor and protector of Zelda. Elderly sage in some games, young warrior in others. Keeper of Sheikah secrets and ancient technology.',
    traits: ['Sheikah Tribe', 'Ancient Knowledge', 'Zelda\'s Guardian', 'Sage of Shadows'],
    games: ['OoT, BotW, TotK, SS, HW'],
    color: 'rupee-purple',
    icon: '🥷'
  },
  {
    name: 'Midna',
    title: 'Twilight Princess',
    description: 'Impish companion from the Twilight Realm. True form is the Twilight Princess. One of the most beloved partners with deep character development.',
    traits: ['Twilight Realm', 'Fused Shadows', 'Mirror of Twilight', 'True Form Revealed'],
    games: ['Twilight Princess'],
    color: 'rupee-purple',
    icon: '🌙'
  },
  {
    name: 'Navi / Tatl / Fi',
    title: 'Fairy Companions',
    description: 'Link\'s recurring fairy guides. Navi (OoT), Tatl (MM), Fi (SS). Provide hints, targeting, and lore — famous for "Hey! Listen!"',
    traits: ['Targeting System', 'Hint System', 'Lore Database', 'Annoying but Essential'],
    games: ['OoT, MM, SS'],
    color: 'rupee-blue',
    icon: '🧚'
  },
  {
    name: 'Tingle',
    title: 'Map Maker',
    description: 'Eccentric 35-year-old man who believes he\'s a fairy. Sells maps, floats on balloons, and has a cult following. Kooloo-Limpah!',
    traits: ['Balloon Flight', 'Map Sales', 'Fairy Delusion', 'Tingle Tower'],
    games: ['MM, WW, TP, PH, SS'],
    color: 'rupee-green',
    icon: '🎈'
  },
  {
    name: 'The Great Deku Tree',
    title: 'Guardian of the Forest',
    description: 'Ancient sentient tree, father of the Kokiri/Koroks. First dungeon in OoT, guide in BotW/TotK. Voice of the forest itself.',
    traits: ['Forest Guardian', 'Kokiri Father', 'First Dungeon', 'Immortal Wisdom'],
    games: ['OoT, WW, BotW, TotK'],
    color: 'rupee-green',
    icon: '🌳'
  },
  {
    name: 'Beedle',
    title: 'Traveling Merchant',
    description: 'The indefatigable beetle-loving merchant found at stables across Hyrule. Sells arrows, materials, and unique treasures. His love for beetles is legendary — "Beedle\'s the name, bugs are my game!"',
    traits: ['Traveling Salesman', 'Beetle Collector', 'Stable Regular', 'Rare Goods'],
    games: ['WW, PH, ST, SS, BotW, TotK'],
    color: 'rupee-gold',
    icon: '🐛'
  },
  {
    name: 'King Rhoam',
    title: 'King of Hyrule',
    description: 'Zelda\'s father and the last king of Hyrule before the Calamity. In BotW, appears as a ghost guiding Link on the Great Plateau. Sacrificed himself to seal Calamity Ganon for 100 years.',
    traits: ['Royal Bloodline', 'Calamity Knowledge', 'Great Plateau Guide', 'Sacrificial Seal'],
    games: ['BotW, TotK (memories)'],
    color: 'rupee-blue',
    icon: '👑'
  }
]

export function Characters() {
  return (
    <section id="characters" className="section" aria-labelledby="characters-title">
      <div className="container">
        <div className="section-header">
          <h2 id="characters-title" className="zelda-font">Key Characters</h2>
          <p>The legendary figures who shape the destiny of Hyrule across every era.</p>
        </div>
        <div className="characters-grid">
          {characters.map((char) => (
            <article key={char.name} className="character-card card">
              <div className="character-header">
                <span className={`character-icon ${char.color}`} aria-hidden="true">
                  {char.icon}
                </span>
                <div className="character-info">
                  <h3 className="character-name zelda-font">{char.name}</h3>
                  <p className="character-title">{char.title}</p>
                </div>
              </div>
              <p className="character-description">{char.description}</p>
              <div className="character-traits" aria-label="Key traits">
                {char.traits.map((trait) => (
                  <span key={trait} className="trait-tag">{trait}</span>
                ))}
              </div>
              <p className="character-games">
                <strong>Appears in:</strong> {char.games}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
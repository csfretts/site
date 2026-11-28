import { Cover } from './components/Cover'
import { Games } from './components/Games'
import { Characters } from './components/Characters'
import { Lore } from './components/Lore'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Cover />
      <main id="main">
        <Games />
        <Characters />
        <Lore />
      </main>
      <Footer />
    </>
  )
}

export default App
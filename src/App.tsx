import { Header } from './components/Header'
import { Cover } from './components/Cover'
import { Games } from './components/Games'
import { Characters } from './components/Characters'
import { Lore } from './components/Lore'
import { Footer } from './components/Footer'
import { Fi } from './components/Fi'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Cover />
      <main id="main">
        <Games />
        <Characters />
        <Lore />
      </main>
      <Footer />
      <Fi />
    </>
  )
}

export default App
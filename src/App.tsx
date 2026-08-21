import { Route, Routes } from 'react-router-dom'
import { Entete, Pied } from './components/Layout'
import { useScrollHaut } from './hooks/useScrollHaut'
import Accueil from './pages/Accueil'
import Nolvea from './pages/Nolvea'
import NolveaPython from './pages/NolveaPython'
import APropos from './pages/APropos'
import Contact from './pages/Contact'
import Introuvable from './pages/Introuvable'

export default function App() {
  useScrollHaut()

  return (
    <>
      <a className="saut-contenu" href="#contenu">Aller au contenu</a>
      <Entete />
      <main id="contenu">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/projects/nolvea" element={<Nolvea />} />
          <Route path="/projects/nolvea-python" element={<NolveaPython />} />
          <Route path="/about" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <Pied />
    </>
  )
}

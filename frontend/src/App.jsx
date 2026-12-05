import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import NotFound from './pages/notfound'
import Legal from './pages/legal'
import Footer from './components/footer'
import Header from './components/header'
import Artisans from './pages/artisans'
import Artisan from './pages/artisan'
import Recherche from './pages/recherche'

function App() {
  return (
  <div className="d-flex flex-column min-vh-100">
  <a href="#main-content" className="skip-link">
    Aller au contenu principal
  </a>

  <Header />

  <div className="flex-grow-1" id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/categorie/:id" element={<Artisans />} />
          <Route path="/artisan/:id" element={<Artisan />} />
          <Route path="/mentions-legales" element={<Legal title="Mentions légales" />} />
          <Route path="/donnees-personnelles" element={<Legal title="Données personnelles" />} />
          <Route path="/accessibilite" element={<Legal title="Accessibilité" />} />
          <Route path="/cookies" element={<Legal title="Cookies" />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App
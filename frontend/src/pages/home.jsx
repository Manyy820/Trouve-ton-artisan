import { useEffect, useState } from 'react'
import api from '../services/api'
import ArtisanCard from '../components/artisancard'
import SEO from '../components/seo'

function Home() {
  const [artisans, setArtisans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  // Récupération des artisans du mois
  useEffect(() => {
    api.get('/artisans/du-mois')
      .then(response => {
        setArtisans(response.data)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <main className="container py-4">
        <SEO
            title="Accueil"
            description="Trouvez un artisan en Auvergne-Rhône-Alpes, découvrez les artisans du mois et contactez directement un professionnel près de chez vous."
        />
      <section className="home-steps mb-4">
  <h1 className="text-center mb-4">
    Comment trouver mon artisan ?
  </h1>

  <ol className="steps-list">
    <li>
      <span className="step-number">1</span>
      <span>Choisir la catégorie d’artisanat dans le menu.</span>
    </li>

    <li>
      <span className="step-number">2</span>
      <span>Choisir un artisan.</span>
    </li>

    <li>
      <span className="step-number">3</span>
      <span>Le contacter via le formulaire de contact.</span>
    </li>

    <li>
      <span className="step-number">4</span>
      <span>Une réponse sera apportée sous 48h.</span>
    </li>
  </ol>
    </section>

      <section>
        <h2 className="home-section-title text-center mb-4">
            Les artisans du mois
        </h2>

        {loading && <p>Chargement des artisans...</p>}

        {error && (
          <p role="alert">
            Impossible de charger les artisans du mois.
          </p>
        )}

        {!loading && !error && artisans.length === 0 && (
          <p>Aucun artisan du mois disponible.</p>
        )}

        <div className="row g-4">
          {artisans.map(artisan => (
            <div
              className="col-12 col-md-4"
              key={artisan.id_artisan}
            >
              <ArtisanCard artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
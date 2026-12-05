import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../services/api'
import ArtisanCard from '../components/artisancard'
import SEO from '../components/seo'

function Recherche() {
  const [searchParams] = useSearchParams()
  const recherche = searchParams.get('q') || ''

  return <RechercheResults key={recherche} recherche={recherche} />
}

function RechercheResults({ recherche }) {
  const [artisans, setArtisans] = useState([])
  const [loading, setLoading] = useState(Boolean(recherche.trim()))
  const [error, setError] = useState('')

useEffect(() => {
  if (!recherche.trim()) {
    return
  }

    api.get('/artisans/recherche', {
      params: { q: recherche }
    })
      .then(response => {
        setArtisans(response.data)
      })
      .catch(err => {
        setError(
          err.response?.data?.message ||
          'Erreur lors de la recherche.'
        )
      })
      .finally(() => {
        setLoading(false)
      })
  }, [recherche])

  return (
    <main className="container py-4">
        <SEO
            title="Résultats de recherche"
            description="Recherchez un artisan en Auvergne-Rhône-Alpes par son nom, sa spécialité ou sa localisation."
        />
        <h1 className="category-title text-center mb-3">
            Résultats de recherche
        </h1>

            <p className="text-center mb-4">
                Recherche : <strong>{recherche}</strong>
            </p>

      {loading && <p>Chargement...</p>}

      {error && (
        <p className="alert alert-danger" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && artisans.length === 0 && (
        <p className="text-center">
            Aucun artisan trouvé.
        </p>
      )}

      <div className="row g-4">
        {artisans.map(artisan => (
          <div
            className="col-12 col-md-6 col-lg-4"
            key={artisan.id_artisan}
          >
            <ArtisanCard artisan={artisan} headingLevel="h2" />
          </div>
        ))}
      </div>
    </main>
  )
}

export default Recherche
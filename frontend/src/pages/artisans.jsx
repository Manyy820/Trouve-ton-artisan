import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import ArtisanCard from '../components/artisancard'
import SEO from '../components/seo'

function Artisans() {
  const { id } = useParams()

  return <ArtisansList key={id} id={id} />
}

function ArtisansList({ id }) {
  const [categorie, setCategorie] = useState('')
  const [artisans, setArtisans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  // Récupération des artisans selon la catégorie
  useEffect(() => {
    api.get(`/artisans/categorie/${id}`)
      .then(response => {
        setArtisans(response.data)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

// Récupération du nom de la catégorie
useEffect(() => {
  api.get('/categories')
    .then(response => {
      const resultat = response.data.find(
        item => item.id_categorie === Number(id)
      )

      setCategorie(resultat?.nom_categorie || 'Liste des artisans')
    })
    .catch(() => {
      setCategorie('Liste des artisans')
    })
}, [id])

  return (
    <main className="container py-4">
        <SEO
            title={categorie || 'Liste des artisans'}
            description={`Découvrez les artisans de la catégorie ${categorie || 'artisanat'} en Auvergne-Rhône-Alpes et contactez-les directement.`}
        />
        <h1 className="category-title text-center mb-4">
            {categorie || 'Liste des artisans'}
        </h1>

      {loading && <p>Chargement des artisans...</p>}

      {error && (
        <p role="alert">
          Impossible de charger les artisans.
        </p>
      )}

      {!loading && !error && artisans.length === 0 && (
        <p>Aucun artisan trouvé.</p>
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

export default Artisans
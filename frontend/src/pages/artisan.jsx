import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import defaultImage from '../assets/images/artisan-default.png'
import ContactForm from '../components/contactform'
import SEO from '../components/seo'

// Vérification de la sécurité des liens externes
function isSafeUrl(url) {
  try {
    const parsedUrl = new URL(url)
    return ['http:', 'https:'].includes(parsedUrl.protocol)
  } catch {
    return false
  }
}

function Artisan() {
  const { id } = useParams()

  return <ArtisanDetail key={id} id={id} />
}

function ArtisanDetail({ id }) {
  const [artisan, setArtisan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  // Récupération de la fiche artisan depuis l'API
  useEffect(() => {
    api.get(`/artisans/${id}`)
      .then(response => {
        setArtisan(response.data)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <main className="container py-4">Chargement...</main>
  }

  if (error || !artisan) {
    return (
      <main className="container py-4">
        <p role="alert">Impossible de trouver cet artisan.</p>
      </main>
    )
  }

    return (
    <main className="container py-4 artisan-detail">
        <SEO
            title={artisan.nom_artisan}
            description={`${artisan.nom_artisan}, ${artisan.Specialite?.nom_specialite || 'artisan'} à ${artisan.localisation}. Découvrez ses prestations et contactez-le directement.`}
        />

      <h1 className="artisan-detail-title text-center">
        {artisan.nom_artisan}
      </h1>

      <img
        src={defaultImage}
        alt="Pictogramme représentant un artisan"
        className="artisan-detail-image"
      />

      <div className="artisan-rating">
        <span className="artisan-stars" aria-hidden="true">
          <span className="stars-empty">★★★★★</span>

          <span
            className="stars-filled"
            style={{ width: `${(Number(artisan.note) / 5) * 100}%` }}
          >
            ★★★★★
          </span>
        </span>

        <span className="artisan-note">
        <span className="visually-hidden">Note : </span>
                {artisan.note}/5
        </span>
      </div>

      <p className="artisan-specialite">
        {artisan.Specialite?.nom_specialite}
      </p>

      <p className="artisan-location">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>

        <span>{artisan.localisation}</span>
      </p>

      {artisan.site_web && isSafeUrl(artisan.site_web) && (
        <p className="mt-3">
          <a
            href={artisan.site_web}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visiter le site web de l'artisan
          </a>
        </p>
      )}

      <section className="artisan-about mt-4">
        <h2>À propos</h2>
        <p>{artisan.description}</p>
      </section>

      <ContactForm
        key={artisan.id_artisan}
        artisanId={artisan.id_artisan}
      />

    </main>
  )
}

export default Artisan
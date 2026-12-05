import { Link } from 'react-router-dom'

function ArtisanCard({ artisan, headingLevel = 'h3' }) {
  const Heading = headingLevel
  return (
    <article className="card artisan-card h-100">
      <div className="card-body">

        <Heading className="h5 card-title">
          <Link
            to={`/artisan/${artisan.id_artisan}`}
            className="stretched-link text-decoration-none"
          >
            {artisan.nom_artisan}
          </Link>
        </Heading>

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

      </div>
    </article>
  )
}

export default ArtisanCard
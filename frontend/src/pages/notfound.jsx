import { Link } from 'react-router-dom'
import SEO from '../components/seo'

function NotFound() {
  return (
    <main className="container notfound-page text-center">
        <SEO
            title="Page introuvable - 404"
            description="La page demandée est introuvable. Retournez à l'accueil de Trouve ton artisan ! pour poursuivre votre navigation."
        />

      <div className="notfound-code" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
          <path d="m8 8 4 4" />
          <path d="m12 8-4 4" />
        </svg>

        <span>404</span>
      </div>

      <h1>Page introuvable</h1>

      <p>
        Désolé, la page que vous recherchez
        n'existe pas ou a été déplacée.
      </p>

      <Link to="/" className="btn btn-primary notfound-button">
        Retour à l'accueil
      </Link>

    </main>
  )
}

export default NotFound
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/images/Logo.png'
import api from '../services/api'

function Header() {
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [error, setError] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

    // Recherche d'un artisan
    const handleSearch = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const recherche = formData.get('q').trim()

    if (recherche) {
      navigate(`/recherche?q=${encodeURIComponent(recherche)}`)
      setMenuOpen(false)
    }
  }

  // Récupération des catégories depuis l'API
  useEffect(() => {
    api.get('/categories')
      .then(response => {
        setCategories(response.data)
      })
      .catch(() => {
        setError(true)
      })
  }, [])

  return (
    <header className="bg-white shadow-sm">
        <div className="container header-layout py-2 py-lg-3">

        <div className="header-brand d-flex align-items-center justify-content-between">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src={logo}
              alt="Trouve ton artisan - Auvergne-Rhône-Alpes"
              className="header-logo img-fluid"
              width="220"
            />
          </Link>

          <button
            type="button"
            className="header-menu-toggle d-lg-none"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="navigation-principale"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
            >
                {menuOpen ? (
            <path d="M6 6l12 12M18 6L6 18" />
            ) : (
            <path d="M3 5h18M3 12h18M3 19h18" />
            )}
            </svg>
          </button>

        </div>

        <form
  className="header-search mt-2"
  role="search"
  onSubmit={handleSearch}
>
  <input
    type="search"
    name="q"
    className="form-control"
    placeholder="Rechercher un artisan..."
    aria-label="Rechercher un artisan"
    maxLength={100}
    required
  />

  <button type="submit" aria-label="Lancer la recherche">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  </button>
</form>

        <nav
          id="navigation-principale"
          className={`mt-3 d-lg-block ${menuOpen ? 'd-block' : 'd-none'}`}
          aria-label="Navigation principale"
        >
          {error && (
            <p role="alert">
              Impossible de charger les catégories.
            </p>
          )}

          <ul className="nav flex-column flex-lg-row">
            {categories.map(categorie => (
              <li className="nav-item" key={categorie.id_categorie}>
                <Link
                  className="nav-link"
                  to={`/categorie/${categorie.id_categorie}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {categorie.nom_categorie}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  )
}

export default Header
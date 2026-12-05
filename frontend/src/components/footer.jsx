import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer bg-secondary text-white py-4">
      <div className="container">
        <div className="footer-content">

          <section className="footer-legal">
            <h2>Informations légales</h2>

            <nav aria-label="Navigation légale">
              <ul className="list-unstyled mb-0">
                <li>
                  <Link to="/mentions-legales">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link to="/donnees-personnelles">
                    Données personnelles
                  </Link>
                </li>
                <li>
                  <Link to="/accessibilite">
                    Accessibilité
                  </Link>
                </li>
                <li>
                  <Link to="/cookies">
                    Cookies
                  </Link>
                </li>
              </ul>
            </nav>
          </section>

          <section className="footer-contact">
            <h2>Contact</h2>

            <address className="mb-0">
              101 cours Charlemagne<br />
              CS 20033<br />
              69269 LYON CEDEX 02<br />
              France<br />
              <a href="tel:+33426734000">
                +33 (0)4 26 73 40 00
              </a>
            </address>
          </section>

        </div>
      </div>
    </footer>
  )
}

export default Footer
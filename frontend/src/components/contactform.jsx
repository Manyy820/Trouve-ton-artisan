import { useState } from 'react'
import api from '../services/api'

function ContactForm({ artisanId }) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  // Envoi du formulaire vers l'API
  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setLoading(true)
    setSuccess('')
    setError('')

    try {
      const response = await api.post('/contact', {
        id_artisan: Number(artisanId),
        nom: formData.get('nom').trim(),
        email: formData.get('email').trim(),
        sujet: formData.get('sujet').trim(),
        message: formData.get('message').trim()
      })

      setSuccess(response.data.message)
      form.reset()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Une erreur est survenue lors de l’envoi.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact-section mt-4">
        <h2 className="text-center mb-4">
            Contacter l’artisan
        </h2>

        <p className="mb-3">
            Tous les champs du formulaire sont obligatoires.
        </p>

      {success && (
        <div className="alert alert-success" role="status">
          {success}
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

        <form
            onSubmit={handleSubmit}
            onChange={() => {
            setSuccess('')
            setError('')
      }}
        >
        <div className="mb-3">
          <label htmlFor="nom" className="form-label">
            Nom
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            className="form-control"
            maxLength={100}
            autoComplete="name"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Adresse e-mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            maxLength={254}
            autoComplete="email"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="sujet" className="form-label">
            Objet
          </label>
          <input
            type="text"
            id="sujet"
            name="sujet"
            className="form-control"
            maxLength={150}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            className="form-control"
            rows="5"
            maxLength={3000}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Envoi en cours...' : 'Envoyer'}
        </button>
      </form>
    </section>
  )
}

export default ContactForm
import { useEffect } from 'react'

function SEO({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Trouve ton artisan !`

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    )

    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }
  }, [title, description])

  return null
}

export default SEO
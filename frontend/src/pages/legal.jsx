import SEO from '../components/seo'

function Legal({ title }) {
  return (
    <main className="container py-5 text-center">
      <SEO
        title={title}
        description={`Consultez les informations relatives à la page ${title} du site Trouve ton artisan !`}
      />

      <h1 className="category-title mb-4">{title}</h1>

      <p>Cette page est actuellement en construction.</p>
    </main>
  )
}

export default Legal
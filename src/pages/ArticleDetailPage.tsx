import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock } from 'lucide-react'
import { useArticleBySlug, useArticles } from '../hooks/useArticles'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { article, loading, error, refetch } = useArticleBySlug(slug || '')
  const { articles } = useArticles(true)

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1
          className="font-cormorant text-5xl font-light text-gray-400 mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Article Not Found
        </h1>
        <Link
          to="/journal"
          className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          BACK TO JOURNAL
        </Link>
      </div>
    )
  }

  const relatedArticles = articles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3)
  
  const articleContent = article.content || ''

  return (
    <div className="w-full">
      {/* Hero image */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src={article.image.replace('w=600&h=400', 'w=1600&h=900').replace('w=800&h=560', 'w=1600&h=900')}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end h-full pb-16 px-6 md:px-20 max-w-4xl">
          <p
            className="text-xs font-montserrat tracking-widest text-white/70 mb-3 uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {article.category}
          </p>
          <h1
            className="font-cormorant text-5xl md:text-7xl font-light text-white leading-tight mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {article.title}
          </h1>
          <div className="flex items-center gap-2 text-white/60">
            <Clock size={14} />
            <span
              className="text-xs font-montserrat tracking-wide"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {article.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Breadcrumb + Back link */}
      <section className="max-w-4xl mx-auto px-6 pt-14 pb-10">
        <div className="flex items-center gap-2 mb-10">
          <Link
            to="/journal"
            className="flex items-center gap-1.5 text-xs font-montserrat tracking-widest text-stone-400 hover:text-gray-700 transition-colors"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <ArrowLeft size={12} />
            JOURNAL
          </Link>
          <span className="text-stone-300 text-xs">|</span>
          <span
            className="text-xs font-montserrat tracking-widest text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {article.category}
          </span>
        </div>

        {/* Article intro */}
        <p
          className="text-lg font-montserrat text-stone-700 leading-relaxed mb-12 italic"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {article.description}
        </p>

        {/* Body content */}
        <div className="prose prose-lg max-w-none">
          <p
            className="text-base font-montserrat text-stone-600 leading-relaxed mb-6"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            There is a particular quality to silence that can only be found in certain places. Not the absence of sound, but rather a fullness — a presence so complete that it renders the usual noise of modern life suddenly, strikingly irrelevant. It is in these rare pockets of the world that true unwinding becomes possible.
          </p>
          <p
            className="text-base font-montserrat text-stone-600 leading-relaxed mb-6"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            We have spent decades seeking out these sanctuaries. From the luminous atolls of the Maldives to the ancient forests of Rwanda, from the sun-bleached shores of the Mediterranean to the mist-shrouded mountains of the Balkans. Each location chosen not merely for its beauty, but for its capacity to restore what the world takes from us.
          </p>
        </div>
      </section>

      {/* Full-width image 1 */}
      <section className="w-full h-[65vh] overflow-hidden my-12">
        <img
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&h=800&fit=crop"
          alt="Wellness sanctuary"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Body content continued */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <h2
          className="font-cormorant text-4xl font-light text-gray-900 mb-6 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          The Architecture of Rest
        </h2>
        <p
          className="text-base font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          True luxury, we have learned, is not about opulence. It is about space — both physical and temporal. It is about the freedom to move slowly, to breathe deeply, to let the mind wander without agenda or urgency. Our resorts are designed around this principle, with architecture that opens onto nature rather than closing it out.
        </p>
        <p
          className="text-base font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          In the Maldives, water villas float above crystalline lagoons, their floors of glass revealing the marine world below. In Montenegro, stone terraces cascade down to the Adriatic, each level offering a different perspective on the interplay of mountain and sea. In Rwanda, floor-to-ceiling windows frame the primordial forest, bringing the outside in without disturbing the delicate ecosystem beyond.
        </p>
        <p
          className="text-base font-montserrat text-stone-600 leading-relaxed mb-10"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          These are not merely beautiful spaces. They are instruments of transformation, carefully calibrated to facilitate the shift from doing to being, from thinking to feeling, from the relentless forward motion of modern life to the timeless rhythm of nature itself.
        </p>
      </section>

      {/* Full-width image 2 */}
      <section className="w-full h-[65vh] overflow-hidden my-12">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600&h=800&fit=crop"
          alt="Spa treatment"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Final section */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <h2
          className="font-cormorant text-4xl font-light text-gray-900 mb-6 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          The Ritual of Renewal
        </h2>
        <p
          className="text-base font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          At the heart of each resort lies our spa — not as an amenity, but as a philosophy made manifest. Here, ancient healing traditions meet contemporary wellness science. Treatments draw on local ingredients and indigenous knowledge: mineral-rich seawater in the Maldives, volcanic clay in Greece, healing herbs from Rwandan rainforests.
        </p>
        <p
          className="text-base font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          But the true magic lies not in any single treatment, but in the cumulative effect of days spent in harmony with natural rhythms. Early morning yoga as the sun rises over the ocean. Afternoon meditation in forest clearings. Evening swims in infinity pools that seem to merge with the horizon. Sleep that comes easily and deeply, uninterrupted by the anxieties that plague urban nights.
        </p>
        <p
          className="text-base font-montserrat text-stone-600 leading-relaxed mb-12"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          This is what it takes to truly unwind: time, space, beauty, and the wisdom to surrender to all three. We invite you to discover it for yourself.
        </p>

        {/* CTA */}
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <Link
            to="/resorts"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            EXPLORE RESORTS
          </Link>
          <Link
            to="/experiences"
            className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-700 hover:text-gray-900 border-b border-gray-700 pb-0.5 transition-colors"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            VIEW EXPERIENCES
          </Link>
        </div>
      </section>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-stone-50 py-20 mt-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-12">
              <h2
                className="font-cormorant text-4xl font-light text-gray-900"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                More from {article.category}
              </h2>
              <Link
                to="/journal"
                className="hidden md:flex items-center gap-2 text-xs font-montserrat tracking-widest text-gray-700 hover:text-gray-900 border-b border-gray-700 pb-0.5"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                VIEW ALL ARTICLES
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((related) => (
                <Link key={related.id} to={related.slug} className="group block">
                  <div className="overflow-hidden mb-4">
                    <img
                      src={related.image}
                      alt={related.title}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p
                    className="text-xs font-montserrat tracking-widest text-stone-500 mb-2 uppercase"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {related.category}
                  </p>
                  <h3
                    className="font-cormorant text-xl font-light text-gray-900 mb-3 leading-snug uppercase tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {related.title}
                  </h3>
                  <p
                    className="text-xs font-montserrat text-stone-600 leading-relaxed mb-4"
                    style={{ fontFamily: "'Montserrat', sans-serif", display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
                  >
                    {related.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-montserrat tracking-widest text-gray-900 group-hover:opacity-60 transition-opacity border-b border-gray-900 pb-0.5"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      READ MORE
                    </span>
                    <span
                      className="text-xs font-montserrat text-stone-400"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {related.readTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
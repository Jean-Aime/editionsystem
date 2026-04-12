import FadeIn from '../components/FadeIn'
import { useResorts } from '../hooks/useResorts'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function ExperiencesPage() {
  const { resorts, loading, error, refetch } = useResorts()

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} onRetry={refetch} />

  if (!resorts || resorts.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-cormorant text-5xl font-light text-stone-400 mb-4">No Resort Found</h1>
        <p className="text-stone-600 font-montserrat text-sm">Please add a resort in the admin panel to view experiences.</p>
      </div>
    )
  }

  const resort = resorts[0]
  const experiences: any[] = resort.experiences || []

  // Images for the strip — use experience images, fallback to a placeholder
  const galleryImages = experiences
    .map((exp: any) => exp.image)
    .filter(Boolean)

  // Parse bullet points: split description by newline, filter empty lines
  const getBullets = (description: string): string[] =>
    (description || '')
      .split('\n')
      .map((l: string) => l.trim())
      .filter(Boolean)

  return (
    <div className="w-full bg-white">

      {/* ── 1. HERO ─────────────────────────────────────────── */}
      <section className="relative w-full h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop"
          alt="Experiences"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <FadeIn delay={0.2}>
            <p className="text-xs font-montserrat tracking-widest mb-5 opacity-60 uppercase">
              At {resort.name}
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-tight mb-6">
              Exceptional Experiences
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-sm font-montserrat text-white/75 leading-relaxed max-w-xl mx-auto">
              Every moment is an invitation to discover, to feel, and to be transformed.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── 2. IMAGES STRIP ─────────────────────────────────── */}
      {galleryImages.length > 0 && (
        <section className="flex overflow-hidden">
          {galleryImages.map((src: string, i: number) => (
            <div
              key={i}
              className="flex-1 min-w-0 h-[420px] md:h-[560px] overflow-hidden"
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </section>
      )}

      {/* ── 3. CONTENT SECTIONS ─────────────────────────────── */}
      {experiences.map((exp: any) => {
        const bullets = getBullets(exp.description)
        return (
          <section
            key={exp.id}
            className="border-b border-stone-200 last:border-b-0"
          >
            <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14 md:py-20">
              <div className="flex flex-col md:flex-row md:gap-0">

                {/* Left — Title */}
                <div className="md:w-64 shrink-0 mb-8 md:mb-0 md:pr-12">
                  <h2 className="font-cormorant text-2xl md:text-3xl tracking-[0.15em] text-stone-900 uppercase">
                    {exp.name}
                  </h2>
                </div>

                {/* Vertical divider */}
                <div className="hidden md:block w-px bg-stone-300 mr-12 self-stretch" />

                {/* Right — Bullet points */}
                <div className="flex-1">
                  {bullets.length > 0 ? (
                    <ul className="space-y-3">
                      {bullets.map((bullet: string, idx: number) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 font-montserrat text-sm text-stone-700 leading-relaxed"
                        >
                          <span className="mt-0.5 shrink-0 text-stone-500">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-montserrat text-sm text-stone-500 italic">
                      No details available.
                    </p>
                  )}
                </div>

              </div>
            </div>
          </section>
        )
      })}

      {experiences.length === 0 && (
        <section className="py-24 text-center">
          <p className="font-montserrat text-sm text-stone-400 uppercase tracking-widest">
            No experiences added yet.
          </p>
        </section>
      )}

    </div>
  )
}
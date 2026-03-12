import { Link } from 'react-router-dom'

export default function OurStoryPage() {
  return (
    <div className="w-full">
      {/* Hero — full-width beach lifestyle image */}
      <section className="w-full h-[70vh] overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop&crop=top"
          alt="Our Story Hero"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/20" />
      </section>

      {/* Breadcrumbs + Intro */}
      <section className="max-w-3xl mx-auto px-6 pt-14 pb-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Link
            to="/"
            className="text-xs font-montserrat tracking-widest text-stone-400 hover:text-gray-700 transition-colors"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            About Mpho Editions
          </Link>
          <span className="text-stone-300 text-xs">|</span>
          <span
            className="text-xs font-montserrat tracking-widest text-gray-900"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Our Story
          </span>
        </div>

        <h1
          className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Our Story
        </h1>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-3"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          For over half a century, Mpho Editions has been crafting extraordinary encounters — those rare and precious moments when the world reveals itself in all its wonder. We are the guardians of the planet's most remarkable places.
        </p>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Each resort is genuinely one of a kind. Each is set in an extraordinary location. And each is characterised by a rare calibre of thoughtful, personalised care — the hallmark of everything we do.
        </p>
      </section>

      {/* Full-width landscape image — palm trees at sunset */}
      <section className="w-full h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&h=700&fit=crop"
          alt="Palm trees at sunset"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Body text block 1 */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          It began with a singular vision: to create places of such exceptional beauty and service that they would redefine what a resort could be. Not simply a place to stay, but a destination that changes the way you see the world — and yourself.
        </p>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          We chose our locations with the same deliberate care a naturalist might choose a field site — seeking out the most extraordinary ecosystems, the most compelling cultures, the most dramatically beautiful landscapes on earth. From the luminous atolls of the Maldives to the primordial forests of Rwanda, from the sun-bleached shores of Baja California to the jewelled waters of the Adriatic.
        </p>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          We built not hotels, but sanctuaries. Places designed from the inside out around the needs and desires of the few fortunate enough to experience them. Where the architecture converses with the landscape, where the cuisine speaks of the soil and sea, where every encounter carries the warmth of genuine human connection.
        </p>
      </section>

      {/* Full-width celebration / people image */}
      <section className="w-full h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1600&h=700&fit=crop"
          alt="Celebration at Mpho Editions"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Body text block 2 */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          At the heart of everything we do is people. The extraordinary people who call these places home — the local communities who welcome our guests with an openness and generosity that cannot be manufactured. The remarkable team members who understand that true luxury is fundamentally about human connection. And the guests themselves, who choose Mpho Editions not simply for comfort, but for the richness of lived experience.
        </p>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          We believe that travel, at its finest, is a form of education — an expansion of consciousness that makes us better citizens of the world. We believe in celebrating the cultures and ecosystems that make each destination unique. And we believe that with privilege comes responsibility: to protect the places we love, to support the communities that surround us, and to leave each destination better than we found it.
        </p>
        <p
          className="text-sm font-montserrat text-stone-600 leading-relaxed mb-10"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          This is our story. One of singular places, extraordinary people, and moments that endure long after the journey ends. We invite you to become part of it.
        </p>

        <Link
          to="#"
          className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          OUR STORY IN NUMBERS
        </Link>
      </section>

      {/* Stats row */}
      <section className="bg-stone-50 py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { number: '16', label: 'Resorts Worldwide' },
            { number: '50+', label: 'Years of Excellence' },
            { number: '6', label: 'Continents' },
            { number: '1', label: 'Standard: The Extraordinary' },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                className="font-cormorant text-5xl font-light text-gray-900 mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {stat.number}
              </p>
              <p
                className="text-xs font-montserrat tracking-widest text-stone-500 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Full-width beach / person image */}
      <section className="w-full h-[65vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&h=800&fit=crop"
          alt="Beach lifestyle"
          className="w-full h-full object-cover"
        />
      </section>
    </div>
  )
}

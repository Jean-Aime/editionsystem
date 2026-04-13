import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useRef, useEffect } from 'react'

interface ResortCardProps {
  image: string
  category?: string
  name: string
  location: string
  description: string
  slug?: string
}

export default function ResortCard({ image, category, name, location, description, slug = '#' }: ResortCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [image])

  return (
    <div className="group flex flex-col">
      {/* Image/Video container with zoom + overlay on hover */}
      <div className="overflow-hidden mb-4 relative">
        {/\.(mp4|mov|avi|webm)$/i.test(image) ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
          >
            <source src={image} type="video/mp4" />
          </video>
        ) : (
          <img
            src={image}
            alt={name}
            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
      </div>

      {/* Category tag */}
      {category && (
        <p
          className="text-xs font-montserrat tracking-widest text-stone-400 mb-1.5 uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '0.14em' }}
        >
          {category}
        </p>
      )}

      {/* Resort name */}
      <h3
        className="font-cormorant text-lg font-semibold text-gray-900 mb-1 leading-snug"
        style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.06em', textTransform: 'uppercase' }}
      >
        {name}
      </h3>

      {/* Location */}
      <div className="flex items-center gap-1 mb-3">
        <MapPin size={10} className="text-stone-400 shrink-0" />
        <p
          className="text-xs font-montserrat text-stone-500 tracking-wide"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {location}
        </p>
      </div>

      {/* Description */}
      <p
        className="text-xs font-montserrat text-stone-600 leading-relaxed mb-4 flex-1"
        style={{ fontFamily: "'Montserrat', sans-serif", display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
      >
        {description}
      </p>

      {/* CTA link */}
      <Link
        to={slug}
        className="inline-flex items-center gap-1.5 text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-50 transition-opacity self-start border-b border-gray-900 pb-0.5"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        EXPLORE MORE
      </Link>
    </div>
  )
}

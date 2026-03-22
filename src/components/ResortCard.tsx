import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import FadeIn from './FadeIn'

interface ResortCardProps {
  image: string;
  category?: string;
  name: string;
  location: string;
  description: string;
  slug?: string;
  delay?: number;
}

export default function ResortCard({ image, category, name, location, description, slug = '#', delay = 0 }: ResortCardProps) {
  return (
    <FadeIn delay={delay}>
      <div className="group flex flex-col">
        <div className="overflow-hidden mb-4 relative">
          <img
            src={image}
            alt={name}
            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        </div>

        {category && (
          <p className="text-xs font-montserrat tracking-widest text-stone-400 mb-1.5 uppercase">
            {category}
          </p>
        )}

        <h3 className="font-cormorant text-lg font-semibold text-gray-900 mb-1 leading-snug uppercase tracking-wider">
          {name}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          <MapPin size={10} className="text-stone-400 shrink-0" />
          <p className="text-xs font-montserrat text-stone-500 tracking-wide">
            {location}
          </p>
        </div>

        <p className="text-xs font-montserrat text-stone-600 leading-relaxed mb-4 flex-1 line-clamp-3">
          {description}
        </p>

        <Link
          to={slug}
          className="inline-flex items-center gap-1.5 text-xs font-montserrat tracking-widest text-gray-900 hover:opacity-50 transition-opacity self-start border-b border-gray-900 pb-0.5"
        >
          EXPLORE MORE
        </Link>
      </div>
    </FadeIn>
  )
}
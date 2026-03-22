"use client";

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import RevealImage from '../components/RevealImage'

const experienceCategories = [
  {
    id: 1,
    title: 'Spa & Wellness',
    subtitle: 'SPA',
    description: 'Step inside our extraordinary spas and let the world drift away. Drawing on ancient healing traditions and modern therapeutic science, our wellness sanctuaries offer a gateway to deep, restorative renewal.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&h=700&fit=crop',
    items: [
      { name: 'ONE SPA', desc: 'Our signature wellness philosophy, expressed through bespoke treatments.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop' },
      { name: 'YOGA & MEDITATION', desc: 'Dawn sessions on private terraces, guided by masters.', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=400&fit=crop' },
      { name: 'HYDROTHERAPY', desc: 'Ocean-infused treatments harnessing the regenerative power of sea water.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&h=400&fit=crop' },
    ],
  },
  {
    id: 2,
    title: 'Adventure & Discovery',
    subtitle: 'DISCOVER',
    description: 'Every Mpho Editions resort is a gateway to extraordinary natural and cultural worlds. From gorilla trekking in Rwandan rainforests to freediving in pristine atolls.',
    image: 'https://images.unsplash.com/photo-1682695794816-b60ce00fa33d?w=1200&h=700&fit=crop',
    items: [
      { name: 'MARINE DISCOVERY', desc: 'Guided dives, snorkelling expeditions, and marine biology.', img: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=500&h=400&fit=crop' },
      { name: 'WILDLIFE ENCOUNTERS', desc: 'Intimate wildlife experiences guided by leading naturalists.', img: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?w=500&h=400&fit=crop' },
      { name: 'WILDERNESS TRAILS', desc: 'Private guided hikes through landscapes of extraordinary beauty.', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500&h=400&fit=crop' },
    ],
  }
]

export default function ExperiencesPage() {
  return (
    <div className="w-full">
      <section className="relative w-full h-[60vh] overflow-hidden">
        <RevealImage 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop" 
          alt="Experiences" 
          aspectRatio="aspect-auto"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/65" />
        <div className="relative z-10 flex flex-col items-center justify-end h-full text-center text-white pb-16 px-6">
          <FadeIn delay={0.4}>
            <p className="text-xs font-montserrat tracking-widest mb-3 opacity-75 uppercase">At Mpho Editions</p>
            <h1 className="font-cormorant text-5xl md:text-7xl font-light leading-none mb-4">Exceptional Experiences</h1>
          </FadeIn>
        </div>
      </section>

      {experienceCategories.map((cat, idx) => (
        <section key={cat.id}>
          <div className={`flex flex-col md:flex-row ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/2 h-80 overflow-hidden">
              <RevealImage src={cat.image} alt={cat.title} aspectRatio="aspect-auto" className="h-full" />
            </div>
            <FadeIn direction={idx % 2 === 1 ? 'right' : 'left'} className="md:w-1/2 bg-stone-50 flex flex-col justify-center px-10 md:px-16 py-14">
              <p className="text-xs font-montserrat tracking-widest text-stone-400 mb-3 uppercase">{cat.subtitle}</p>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mb-5 leading-tight">{cat.title}</h2>
              <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-7">{cat.description}</p>
              <Link to="#" className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all duration-300 w-fit">
                DISCOVER MORE <ArrowRight size={12} />
              </Link>
            </FadeIn>
          </div>

          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {cat.items.map((item, i) => (
                <FadeIn key={item.name} delay={i * 0.1}>
                  <div className="group">
                    <RevealImage src={item.img} alt={item.name} aspectRatio="aspect-video" className="mb-4" />
                    <h4 className="font-cormorant text-xl font-light text-gray-900 mb-2 tracking-wide">{item.name}</h4>
                    <p className="text-xs font-montserrat text-stone-600 leading-relaxed mb-3">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
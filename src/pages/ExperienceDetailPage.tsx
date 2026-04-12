import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

interface Section {
  galleryImage1: string;
  galleryImage2: string;
  galleryImage3: string;
  title: string;
  content: string;
}

interface Experience {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  sections?: Section[];
  resort?: { id: string; name: string; slug: string };
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ExperienceDetailPage() {
  const { experienceId } = useParams<{ slug?: string; experienceId: string }>();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!experienceId) return;
    fetch(`${API}/api/experiences/${experienceId}`)
      .then(r => r.json())
      .then(d => setExperience(d.data?.experience || null))
      .catch(() => setExperience(null))
      .finally(() => setLoading(false));
  }, [experienceId]);

  // Scroll-reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('animate-in'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [experience]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-montserrat text-sm text-stone-400 tracking-widest uppercase">Loading...</p>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <p className="font-montserrat text-sm text-stone-500">Experience not found.</p>
        <Link to="/" className="text-xs font-montserrat tracking-widest uppercase border-b border-stone-900 pb-1">Back to Home</Link>
      </div>
    );
  }

  const sections = Array.isArray(experience.sections) && experience.sections.length > 0
    ? experience.sections
    : [];

  return (
    <div className="w-full bg-white">

      {/* ── HERO — matches homepage exactly ── */}
      <section className="relative w-full h-screen">
        <img src={experience.image} alt={experience.name}
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-end h-full pb-16 px-10 md:px-20 max-w-4xl">
          <p className="text-xs font-montserrat tracking-widest text-white/70 mb-3 uppercase">
            {experience.resort?.name} · {experience.category}
          </p>
          <h1 className="font-cormorant text-5xl md:text-7xl font-light text-white leading-none mb-4">
            {experience.name}
          </h1>
        </div>
      </section>

      {/* ── SECTIONS LOOP: gallery strip → inclusions ── */}
      {sections.map((sec, idx) => {
        const gallery = [sec.galleryImage1, sec.galleryImage2, sec.galleryImage3].filter(Boolean);
        const bullets = sec.content.split('\n').map(l => l.trim()).filter(Boolean);

        return (
          <div key={idx}>
            {/* Gallery strip */}
            {gallery.length > 0 && (
              <section className="animate-on-scroll grid grid-cols-3 gap-1 md:gap-2 p-1 md:p-2">
                {gallery.map((img, i) => (
                  <div key={i} className="aspect-[4/3] overflow-hidden">
                    <img src={img} alt={`${experience.name} section ${idx + 1} image ${i + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                ))}
              </section>
            )}

            {/* Inclusions */}
            {(sec.title || bullets.length > 0) && (
              <section className="animate-on-scroll max-w-5xl mx-auto px-6 md:px-12 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1px_2fr] gap-8 md:gap-16 items-start">
                  <h2 className="font-cormorant text-2xl md:text-3xl font-light text-gray-900 uppercase tracking-[0.2em] leading-tight">
                    {sec.title || 'INCLUSIONS'}
                  </h2>
                  <div className="hidden md:block w-px self-stretch bg-stone-200" />
                  <div className="space-y-3">
                    {bullets.map((bullet, i) => (
                      <p key={i} className="font-montserrat text-sm text-stone-600 leading-relaxed flex items-start gap-3">
                        <span className="text-stone-400 shrink-0 mt-0.5">•</span>
                        {bullet}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        );
      })}

      {/* ── BACK LINK ── */}
      {experience.resort && (
        <section className="animate-on-scroll max-w-5xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
          <div className="border-t border-stone-200 pt-10">
            <Link to={`/resorts/${experience.resort.slug}`}
              className="inline-block font-montserrat text-[10px] tracking-[0.3em] text-gray-900 uppercase border-b border-gray-900 pb-1 hover:opacity-60 transition-opacity">
              ← Back to {experience.resort.name}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

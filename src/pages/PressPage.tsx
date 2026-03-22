"use client";

import { FileText, Download, Mail, ExternalLink } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import RevealImage from '../components/RevealImage';

const news = [
  {
    date: 'March 15, 2026',
    title: 'Mpho Editions Reethi Rah Named World\'s Best Island Resort',
    category: 'Awards',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=420&fit=crop'
  },
  {
    date: 'February 28, 2026',
    title: 'Announcing Our Newest Destination: Mpho Editions Aesthesis',
    category: 'Expansion',
    image: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=600&h=420&fit=crop'
  },
  {
    date: 'January 12, 2026',
    title: 'Mpho Editions Commits to 100% Renewable Energy by 2030',
    category: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=420&fit=crop'
  }
];

export default function PressPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-stone-50 py-24 px-6 border-b border-stone-100">
        <FadeIn className="max-w-7xl mx-auto text-center">
          <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Media Center</p>
          <h1 className="font-cormorant text-6xl md:text-7xl font-light text-gray-900 mb-6">Press & News</h1>
          <p className="text-sm font-montserrat text-stone-600 leading-relaxed max-w-xl mx-auto">
            The latest stories, announcements, and media assets from the world of Mpho Editions.
          </p>
        </FadeIn>
      </section>

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <FadeIn className="mb-12">
          <h2 className="font-cormorant text-4xl font-light text-gray-900 uppercase tracking-wide">Latest Announcements</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {news.map((item, idx) => (
            <div key={item.title} className="group cursor-pointer">
              <RevealImage src={item.image} alt={item.title} aspectRatio="aspect-[16/10]" className="mb-6" delay={idx * 0.1} />
              <FadeIn delay={idx * 0.1 + 0.3}>
                <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">{item.category} • {item.date}</p>
                <h3 className="font-cormorant text-2xl text-gray-900 uppercase tracking-wide mb-4 group-hover:text-stone-600 transition-colors">{item.title}</h3>
                <button className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 pb-1 uppercase">
                  Read More <ExternalLink size={12} />
                </button>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* Media Kit */}
      <section className="bg-stone-950 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <h2 className="font-cormorant text-4xl md:text-5xl font-light mb-6 uppercase tracking-wide">Media Kit</h2>
            <p className="text-sm font-montserrat text-stone-400 leading-relaxed mb-10">
              Download our comprehensive media kit, including high-resolution brand assets, resort photography, and executive biographies.
            </p>
            <div className="space-y-4">
              {[
                { label: 'Brand Guidelines & Logos', size: '12 MB' },
                { label: 'Resort Photography Collection', size: '245 MB' },
                { label: 'Executive Biographies', size: '4 MB' },
                { label: 'Sustainability Report 2025', size: '8 MB' },
              ].map((file, idx) => (
                <FadeIn key={file.label} delay={idx * 0.1} direction="none">
                  <div className="flex items-center justify-between p-4 border border-stone-800 hover:bg-stone-900 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <FileText size={18} className="text-stone-500" />
                      <span className="text-xs font-montserrat tracking-widest uppercase">{file.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-500">
                      <span className="text-[10px] font-montserrat">{file.size}</span>
                      <Download size={14} />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
          <FadeIn direction="left" className="bg-stone-900 p-12 border border-stone-800">
            <Mail size={32} className="text-stone-500 mb-6" />
            <h3 className="font-cormorant text-3xl font-light mb-4 uppercase tracking-wide">Media Inquiries</h3>
            <p className="text-sm font-montserrat text-stone-400 leading-relaxed mb-8">
              For all press inquiries, interview requests, or filming permissions, please contact our global communications team.
            </p>
            <a href="mailto:press@mphoeditions.com" className="text-lg font-cormorant text-white border-b border-white pb-1 hover:opacity-60 transition-opacity">
              press@mphoeditions.com
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
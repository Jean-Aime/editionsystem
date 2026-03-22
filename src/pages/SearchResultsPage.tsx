"use client";

import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { resorts, articles } from '../data/resorts';
import ResortCard from '../components/ResortCard';
import { Search, ArrowRight } from 'lucide-react';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const filteredResorts = resorts.filter(r => 
    r.name.toLowerCase().includes(query) || 
    r.location.toLowerCase().includes(query) ||
    r.description.toLowerCase().includes(query)
  );

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(query) || 
    a.description.toLowerCase().includes(query) ||
    a.category.toLowerCase().includes(query)
  );

  const totalResults = filteredResorts.length + filteredArticles.length;

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Search Header */}
      <section className="bg-stone-50 py-20 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[10px] font-montserrat tracking-[0.3em] text-stone-400 uppercase mb-4">Search Results</p>
          <h1 className="font-cormorant text-5xl md:text-6xl font-light text-gray-900 mb-8">
            {totalResults > 0 ? `Showing results for "${query}"` : `No results found for "${query}"`}
          </h1>
          
          {totalResults === 0 && (
            <div className="max-w-md">
              <p className="text-sm font-montserrat text-stone-600 leading-relaxed mb-8">
                We couldn't find any destinations or stories matching your search. Please try different keywords or explore our curated collections.
              </p>
              <Link 
                to="/resorts" 
                className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
              >
                BROWSE ALL RESORTS
              </Link>
            </div>
          )}
        </div>
      </section>

      {totalResults > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
          {/* Resorts Section */}
          {filteredResorts.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-12 border-b border-stone-100 pb-6">
                <h2 className="font-cormorant text-3xl tracking-wide uppercase">Resorts ({filteredResorts.length})</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
                {filteredResorts.map((resort) => (
                  <ResortCard
                    key={resort.id}
                    image={resort.image}
                    category={resort.category}
                    name={resort.name}
                    location={resort.location}
                    description={resort.description}
                    slug={`/resorts/${resort.slug}`}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Articles Section */}
          {filteredArticles.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-12 border-b border-stone-100 pb-6">
                <h2 className="font-cormorant text-3xl tracking-wide uppercase">Journal Stories ({filteredArticles.length})</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {filteredArticles.map((article) => (
                  <Link key={article.id} to={article.slug} className="group block">
                    <div className="aspect-[16/10] overflow-hidden mb-6">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <p className="text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-3">{article.category}</p>
                    <h3 className="font-cormorant text-2xl text-gray-900 mb-4 group-hover:text-stone-600 transition-colors uppercase tracking-wide leading-tight">
                      {article.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] font-montserrat tracking-widest text-gray-900 border-b border-gray-900 w-fit pb-1">
                      READ STORY <ArrowRight size={12} />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Discovery CTA */}
      <section className="bg-stone-900 py-24 px-6 text-center">
        <h2 className="font-cormorant text-4xl md:text-5xl font-light text-white mb-6">Still Seeking Inspiration?</h2>
        <p className="text-sm font-montserrat text-stone-400 leading-relaxed max-w-md mx-auto mb-10">
          Allow us to guide you toward your next extraordinary destination with our handpicked selections.
        </p>
        <Link 
          to="/curated" 
          className="inline-flex items-center gap-2 text-xs font-montserrat tracking-widest border border-white text-white px-10 py-4 hover:bg-white hover:text-gray-900 transition-all"
        >
          EXPLORE CURATED
        </Link>
      </section>
    </div>
  );
}
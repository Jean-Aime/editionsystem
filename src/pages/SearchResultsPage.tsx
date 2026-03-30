import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, MapPin, Calendar } from 'lucide-react';

interface Resort {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: string;
  image: string;
  description: string;
}

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const [resorts, setResorts] = useState<Resort[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  useEffect(() => {
    fetchSearchResults();
  }, [searchParams]);

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const query = searchParams.get('q') || '';
      const location = searchParams.get('location') || '';
      const category = searchParams.get('category') || '';

      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/resorts`);
      const data = await response.json();
      
      let filtered = data.data.resorts || [];

      // Filter by search query
      if (query) {
        filtered = filtered.filter((resort: Resort) =>
          resort.name.toLowerCase().includes(query.toLowerCase()) ||
          resort.location.toLowerCase().includes(query.toLowerCase()) ||
          resort.description.toLowerCase().includes(query.toLowerCase())
        );
      }

      // Filter by location
      if (location) {
        filtered = filtered.filter((resort: Resort) =>
          resort.location.toLowerCase().includes(location.toLowerCase())
        );
      }

      // Filter by category
      if (category) {
        filtered = filtered.filter((resort: Resort) =>
          resort.category === category
        );
      }

      setResorts(filtered);
    } catch (error) {
      console.error('Error fetching search results:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Search Header */}
      <div className="bg-stone-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-cormorant text-4xl md:text-5xl tracking-wide uppercase text-center mb-8">
            Search Results
          </h1>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search resorts, locations, experiences..."
                className="w-full pl-12 pr-4 py-4 bg-white text-stone-900 font-montserrat text-sm outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-stone-900 text-white px-6 py-2 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Summary */}
        <div className="mb-8">
          <p className="font-montserrat text-sm text-stone-600">
            {loading ? (
              'Searching...'
            ) : (
              <>
                Found <span className="font-semibold text-stone-900">{resorts.length}</span> result{resorts.length !== 1 ? 's' : ''}
                {searchParams.get('q') && (
                  <> for "<span className="font-semibold text-stone-900">{searchParams.get('q')}</span>"</>
                )}
              </>
            )}
          </p>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <p className="font-montserrat text-sm text-stone-400">Loading results...</p>
          </div>
        ) : resorts.length === 0 ? (
          <div className="text-center py-20">
            <div className="mb-6">
              <Search size={64} className="mx-auto text-stone-300" />
            </div>
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-4 text-stone-900">
              No Results Found
            </h2>
            <p className="font-montserrat text-sm text-stone-600 mb-8 max-w-md mx-auto">
              We couldn't find any resorts matching your search. Try adjusting your search terms or browse all our destinations.
            </p>
            <Link
              to="/resorts"
              className="inline-block bg-stone-900 text-white px-8 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              View All Resorts
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resorts.map((resort) => (
              <Link
                key={resort.id}
                to={`/resorts/${resort.slug}`}
                className="group bg-white border border-stone-200 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={resort.image}
                    alt={resort.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={14} className="text-stone-400" />
                    <p className="font-montserrat text-xs tracking-widest uppercase text-stone-400">
                      {resort.location}
                    </p>
                  </div>
                  <h3 className="font-cormorant text-2xl tracking-wide uppercase mb-3 text-stone-900 group-hover:text-stone-600 transition-colors">
                    {resort.name}
                  </h3>
                  <p className="font-montserrat text-xs text-stone-600 leading-relaxed line-clamp-3 mb-4">
                    {resort.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-montserrat text-[10px] tracking-widest uppercase text-stone-400">
                      {resort.category}
                    </span>
                    <span className="font-montserrat text-xs text-stone-900 group-hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Suggestions */}
        {!loading && resorts.length > 0 && (
          <div className="mt-16 bg-stone-100 p-8 rounded text-center">
            <h2 className="font-cormorant text-2xl tracking-wide uppercase mb-4">
              Didn't Find What You're Looking For?
            </h2>
            <p className="font-montserrat text-sm text-stone-600 mb-6 max-w-xl mx-auto">
              Our team can help you find the perfect resort for your needs. Contact us for personalized recommendations.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-stone-900 text-white px-8 py-3 font-montserrat text-xs tracking-widest uppercase hover:bg-stone-800 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;

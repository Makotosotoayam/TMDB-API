import { useState, useEffect, useCallback, useRef } from 'react';
import { Search, Film, Settings, AlertTriangle } from 'lucide-react';
import { searchMovies, getPopularMovies } from './api';
import { MovieCard } from './components/MovieCard';
import { MovieModal } from './components/MovieModal';
import { SettingsModal } from './components/SettingsModal';
import { Movie } from './types';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const searchTimeoutRef = useRef<number | null>(null);

  const fetchPopular = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPopularMovies();
      setMovies(data.results || []);
    } catch (err: any) {
      console.error(err);
      setError('Failed to fetch movies. Please check your API key in Settings.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      fetchPopular();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await searchMovies(searchQuery);
      setMovies(data.results || []);
      if (data.results?.length === 0) {
        setError('No movies found matching your search.');
      }
    } catch (err: any) {
      console.error(err);
      setError('Failed to search movies. Please check your API key in Settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPopular();
  }, []);

  useEffect(() => {
    if (searchTimeoutRef.current) {
      window.clearTimeout(searchTimeoutRef.current);
    }
    
    // Only debounce if there's a query, otherwise it's handled by handleSearch logic
    if (query !== undefined) {
      searchTimeoutRef.current = window.setTimeout(() => {
        handleSearch(query);
      }, 500);
    }

    return () => {
      if (searchTimeoutRef.current) {
        window.clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, handleSearch]);

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Film className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                CineMASearch
              </h1>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="relative w-full sm:w-80">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-700 rounded-xl leading-5 bg-gray-800/50 text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all sm:text-sm"
                  placeholder="Cari movies..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button 
                onClick={() => setIsSettingsOpen(true)}
                className="p-2.5 bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 rounded-xl border border-gray-700 transition-colors"
                title="API Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-200">
            {query.trim() ? `Search Results for "${query}"` : 'Popular Movies'}
          </h2>
        </div>

        {error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <AlertTriangle className="w-16 h-16 text-yellow-500 mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">{error}</h3>
            <p className="text-gray-400 max-w-md mb-6">
              There was an issue connecting to the TMDB API. The default API key might be rate-limited.
            </p>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
            >
              Configure API Key
            </button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-800 rounded-xl aspect-[2/3] border border-gray-700/50"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onClick={setSelectedMovieId} />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      <MovieModal movieId={selectedMovieId} onClose={() => setSelectedMovieId(null)} />
      {isSettingsOpen && <SettingsModal onClose={() => setIsSettingsOpen(false)} />}
    </div>
  );
}

export default App;

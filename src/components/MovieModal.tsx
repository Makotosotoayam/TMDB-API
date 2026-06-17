import React, { useEffect, useState } from 'react';
import { X, Star, Clock, Calendar } from 'lucide-react';
import { getMovieDetails, getImageUrl } from '../api';
import { MovieDetails } from '../types';

interface MovieModalProps {
  movieId: number | null;
  onClose: () => void;
}

export const MovieModal: React.FC<MovieModalProps> = ({ movieId, onClose }) => {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (movieId) {
      setLoading(true);
      getMovieDetails(movieId)
        .then(setMovie)
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setMovie(null);
    }
  }, [movieId]);

  if (!movieId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-gray-900 w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-y-auto shadow-2xl border border-gray-700 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : movie ? (
          <div>
            {/* Hero Section */}
            <div className="relative h-64 sm:h-96">
              <img 
                src={getImageUrl(movie.backdrop_path, 'original', 'backdrop')} 
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end">
                <div className="hidden sm:block w-32 md:w-48 flex-shrink-0 mr-6 rounded-lg overflow-hidden shadow-xl border border-gray-700 translate-y-12 bg-gray-800">
                  <img src={getImageUrl(movie.poster_path, 'w500', 'poster')} alt={movie.title} className="w-full h-auto" />
                </div>
                <div>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{movie.title}</h2>
                  {movie.tagline && <p className="text-gray-300 text-lg italic mb-3">{movie.tagline}</p>}
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-300">
                    <div className="flex items-center gap-1 bg-gray-800/80 px-2 py-1 rounded">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white">{movie.vote_average.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(movie.release_date).getFullYear() || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{movie.runtime} min</span>
                    </div>
                    <div className="flex gap-2">
                      {movie.genres.map(g => (
                        <span key={g.id} className="px-2 py-1 bg-blue-900/40 text-blue-300 rounded border border-blue-900/50">
                          {g.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 sm:p-8 sm:ml-48 md:ml-56 sm:pt-4">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-3">Overview</h3>
                <p className="text-gray-300 leading-relaxed">{movie.overview || 'No overview available.'}</p>
              </div>

              {movie.credits?.cast?.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-4">Top Cast</h3>
                  <div className="flex overflow-x-auto gap-4 pb-4 snap-x">
                    {movie.credits.cast.slice(0, 10).map(actor => (
                      <div key={actor.id} className="flex-shrink-0 w-24 snap-start">
                        <div className="aspect-[2/3] rounded-lg overflow-hidden mb-2 bg-gray-800">
                          {actor.profile_path ? (
                            <img src={getImageUrl(actor.profile_path, 'w200', 'profile')} alt={actor.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-500 bg-gray-800">No Image</div>
                          )}
                        </div>
                        <p className="text-white text-sm font-medium truncate">{actor.name}</p>
                        <p className="text-gray-400 text-xs truncate">{actor.character}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {movie.videos?.results?.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Trailer</h3>
                  <div className="aspect-video rounded-xl overflow-hidden bg-black border border-gray-700">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${movie.videos.results.find(v => v.type === 'Trailer')?.key || movie.videos.results[0].key}`}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-gray-400">Failed to load movie details.</div>
        )}
      </div>
    </div>
  );
};

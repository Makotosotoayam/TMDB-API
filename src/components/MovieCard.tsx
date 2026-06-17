
import React from 'react';
import { Star, Calendar } from 'lucide-react';
import { getImageUrl } from '../api';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (id: number) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  
  return (
    <div 
      className="bg-gray-800 rounded-xl overflow-hidden cursor-pointer transition-transform hover:scale-105 hover:shadow-xl hover:shadow-blue-900/20 group border border-gray-700"
      onClick={() => onClick(movie.id)}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={getImageUrl(movie.poster_path, 'w500', 'poster')} 
          alt={movie.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-lg leading-tight mb-1 line-clamp-2">{movie.title}</h3>
          <div className="flex items-center text-gray-300 text-sm space-x-4">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>{movie.vote_average ? movie.vote_average.toFixed(1) : 'NR'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{releaseYear}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

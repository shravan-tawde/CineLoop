import React from 'react';
import { IMAGE_BASE_URL } from '../api/tmdb';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="relative group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20 bg-gray-800 block">
      
      <img 
        src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} 
        alt={movie.title} 
        className="w-full h-full object-cover aspect-[2/3]"
        loading="lazy"
      />

      <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md text-yellow-400 font-bold px-2 py-1 rounded-md text-sm flex items-center gap-1">
        ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-white font-bold text-lg leading-tight line-clamp-2">{movie.title}</h3>
        <p className="text-gray-400 text-sm mt-1">{movie.release_date?.split('-')[0]}</p>
      </div>

    </Link>
  );
};

export default MovieCard;
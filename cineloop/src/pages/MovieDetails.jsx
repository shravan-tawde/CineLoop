import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails, IMAGE_BASE_URL } from '../api/tmdb';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div className="text-white text-center mt-20 text-xl">Loading...</div>;
  if (!movie) return <div className="text-white text-center mt-20 text-xl">Movie not found!</div>;

  return (
    <div className="relative min-h-screen text-white">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}
      ></div>
      
      <div className="relative z-10 p-6 md:p-12 flex flex-col md:flex-row gap-8 max-w-6xl mx-auto pt-24">
        <img 
          src={`${IMAGE_BASE_URL}${movie.poster_path}`} 
          alt={movie.title} 
          className="w-64 md:w-80 rounded-xl shadow-2xl border border-gray-700"
        />
        
        <div className="flex flex-col justify-center max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{movie.title}</h1>
          <p className="text-gray-400 italic mb-4">{movie.tagline}</p>
          
          <div className="flex gap-4 text-sm font-semibold mb-6">
            <span className="bg-red-600 px-3 py-1 rounded-md">⭐ {movie.vote_average?.toFixed(1)}</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">{movie.release_date?.split('-')[0]}</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">{movie.runtime} min</span>
          </div>

          <h3 className="text-xl font-bold mb-2">Overview</h3>
          <p className="text-gray-300 leading-relaxed mb-8">{movie.overview}</p>
          
          <button 
            onClick={() => navigate(-1)} 
            className="bg-white text-black font-bold py-2 px-6 rounded-lg w-max hover:bg-gray-300 transition-colors"
          >
            ⬅ Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
import React, { useEffect, useState } from 'react';
import { getPopularMovies } from '../api/tmdb';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getPopularMovies();
        setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) return <div className="text-white text-center mt-20 text-xl">Loading CineLoop... 🍿</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-red-600 pl-3">Trending Now</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

function App() {
  return (
    <div className="min-h-screen bg-[#0f1014] text-white font-sans">
      <nav className="sticky top-0 z-50 bg-[#0f1014]/80 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold tracking-wider text-red-600">
          Cine<span className="text-white">Loop</span>
        </Link>
        <div className="flex gap-6 text-sm font-semibold text-gray-300">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
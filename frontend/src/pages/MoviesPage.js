import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import MovieSection from '../components/MovieSection';
import { toast } from 'sonner';

const MoviesPage = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllMovies();
  }, []);

  const fetchAllMovies = async () => {
    setLoading(true);
    try {
      const [trending, popular, topRated, nowPlaying, upcoming] = await Promise.all([
        axios.get(`${API}/movies/trending`),
        axios.get(`${API}/movies/popular`),
        axios.get(`${API}/movies/top-rated`),
        axios.get(`${API}/movies/now-playing`),
        axios.get(`${API}/movies/upcoming`),
      ]);

      setTrendingMovies(trending.data.results || []);
      setPopularMovies(popular.data.results || []);
      setTopRatedMovies(topRated.data.results || []);
      setNowPlayingMovies(nowPlaying.data.results || []);
      setUpcomingMovies(upcoming.data.results || []);
    } catch (error) {
      console.error('Error fetching movies:', error);
      toast.error('Failed to load movies');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 
          className="text-3xl sm:text-4xl font-bold mb-8"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          MOVIES
        </h1>

        <MovieSection
          title="TRENDING THIS WEEK"
          movies={trendingMovies}
          loading={loading}
        />

        <MovieSection
          title="NOW PLAYING"
          movies={nowPlayingMovies}
          loading={loading}
        />

        <MovieSection
          title="POPULAR"
          movies={popularMovies}
          loading={loading}
        />

        <MovieSection
          title="TOP RATED"
          movies={topRatedMovies}
          loading={loading}
        />

        <MovieSection
          title="COMING SOON"
          movies={upcomingMovies}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default MoviesPage;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import FavoritesPage from './pages/FavoritesPage';
import WatchlistPage from './pages/WatchlistPage';
import MovieDetailPage from './pages/MovieDetailPage';
import GenrePage from './pages/GenrePage';
import MoviesPage from './pages/MoviesPage';
import TVShowsPage from './pages/TVShowsPage';
import TVShowDetailPage from './pages/TVShowDetailPage';
import AnimePage from './pages/AnimePage';
import AnimeDetailPage from './pages/AnimeDetailPage';
import WatchMoviePage from './pages/WatchMoviePage';
import WatchTVShowPage from './pages/WatchTVShowPage';
import WatchAnimePage from './pages/WatchAnimePage';
import BottomNav from './components/BottomNav';
import { Toaster } from './components/ui/sonner';
import '@/App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const getUserId = () => {
  let userId = localStorage.getItem('movie_user_id');
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('movie_user_id', userId);
  }
  return userId;
};

export const USER_ID = getUserId();

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Header />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/tv-shows" element={<TVShowsPage />} />
          <Route path="/anime" element={<AnimePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/tv/:id" element={<TVShowDetailPage />} />
          <Route path="/anime/:slug" element={<AnimeDetailPage />} />
          <Route path="/watch/movie/:id" element={<WatchMoviePage />} />
          <Route path="/watch/tv/:id" element={<WatchTVShowPage />} />
          <Route path="/watch/anime/:slug" element={<WatchAnimePage />} />
          <Route path="/genre/:id" element={<GenrePage />} />
        </Routes>
        
        <BottomNav />
        
        <Toaster position="top-center" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import AnimeSection from '../components/AnimeSection';
import { toast } from 'sonner';

const AnimePage = () => {
  const [actionAnime, setActionAnime] = useState([]);
  const [adventureAnime, setAdventureAnime] = useState([]);
  const [comedyAnime, setComedyAnime] = useState([]);
  const [dramaAnime, setDramaAnime] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllAnime();
  }, []);

  const fetchAllAnime = async () => {
    setLoading(true);
    try {
      const [action, adventure, comedy, drama] = await Promise.all([
        axios.get(`${API}/anime/genre?genere=Action&page=1`),
        axios.get(`${API}/anime/genre?genere=Adventure&page=1`),
        axios.get(`${API}/anime/genre?genere=Comedy&page=1`),
        axios.get(`${API}/anime/genre?genere=Drama&page=1`),
      ]);

      setActionAnime(action.data?.data?.data || []);
      setAdventureAnime(adventure.data?.data?.data || []);
      setComedyAnime(comedy.data?.data?.data || []);
      setDramaAnime(drama.data?.data?.data || []);
    } catch (error) {
      console.error('Error fetching anime:', error);
      toast.error('Failed to load anime');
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
          ANIME
        </h1>

        <AnimeSection
          title="ACTION"
          animes={actionAnime}
          loading={loading}
        />

        <AnimeSection
          title="ADVENTURE"
          animes={adventureAnime}
          loading={loading}
        />

        <AnimeSection
          title="COMEDY"
          animes={comedyAnime}
          loading={loading}
        />

        <AnimeSection
          title="DRAMA"
          animes={dramaAnime}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default AnimePage;

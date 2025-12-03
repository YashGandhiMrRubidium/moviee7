import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import { ArrowLeft, Play, Star } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '../components/ui/skeleton';

const AnimeDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchAnimeDetails();
    }
  }, [slug]);

  const fetchAnimeDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/anime/details?slug=${slug}`);
      setAnime(response.data.data);
    } catch (error) {
      console.error('Error fetching anime details:', error);
      toast.error('Failed to load anime details');
    }
    setLoading(false);
  };

  const handleWatchEpisode = (seasonNumber, episodeNumber) => {
    navigate(`/watch/anime/${slug}?season=${seasonNumber}&episode=${episodeNumber}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Skeleton className="w-full h-96 bg-white/5 mb-4" />
          <Skeleton className="w-3/4 h-8 bg-white/5 mb-4" />
        </div>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p>Anime not found</p>
          <button
            onClick={() => navigate('/anime')}
            className="mt-4 glass-effect px-6 py-2 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Go to Anime Page
          </button>
        </div>
      </div>
    );
  }

  const posterUrl = anime.poster ? `https://fireani.me/img/posters/${anime.poster}` : null;
  const backdropUrl = anime.backdrop ? `https://fireani.me/img/backdrops/${anime.backdrop}` : null;

  return (
    <div className="min-h-screen bg-black pt-16 pb-20">
      {/* Backdrop */}
      {backdropUrl && (
        <div className="absolute top-0 left-0 right-0 h-[500px] opacity-20">
          <img
            src={backdropUrl}
            alt={anime.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 py-6">
        {/* Back Button */}
        <button
          onClick={() => navigate('/anime')}
          className="mb-6 glass-effect p-3 rounded-full hover:bg-white/20 transition-all duration-300"
        >
          <ArrowLeft size={24} />
        </button>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={anime.title}
                className="w-full md:w-80 rounded-lg shadow-2xl"
              />
            ) : (
              <div className="w-full md:w-80 aspect-[2/3] bg-white/5 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">No Poster</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2" style={{ fontFamily: 'Space Mono, monospace' }}>
              {anime.title}
            </h1>

            {anime.vote_avg && (
              <div className="flex items-center gap-2 mb-4">
                <Star size={20} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xl font-bold">{anime.vote_avg.toFixed(1)}</span>
                {anime.vote_count && (
                  <span className="text-gray-400 text-sm">({anime.vote_count} votes)</span>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3 mb-4">
              {anime.start && (
                <span className="glass-effect px-3 py-1 rounded-full text-sm">
                  {anime.start}{anime.end && anime.end !== anime.start ? ` - ${anime.end}` : ''}
                </span>
              )}
              {anime.item_type && (
                <span className="glass-effect px-3 py-1 rounded-full text-sm">
                  {anime.item_type}
                </span>
              )}
            </div>

            {anime.generes && anime.generes.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {anime.generes.map((genre, index) => (
                  <span key={index} className="glass-effect px-3 py-1 rounded-full text-sm text-blue-400">
                    {genre}
                  </span>
                ))}
              </div>
            )}

            {anime.desc && (
              <p className="text-gray-300 leading-relaxed mb-6">
                {anime.desc}
              </p>
            )}
          </div>
        </div>

        {/* Seasons & Episodes */}
        {anime.anime_seasons && anime.anime_seasons.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'Space Mono, monospace' }}>
              SEASONS & EPISODES
            </h2>
            {anime.anime_seasons.map((season) => (
              <div key={season.id} className="glass-effect rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">{season.season}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {season.anime_episodes && season.anime_episodes.map((episode) => (
                    <button
                      key={episode.id}
                      onClick={() => handleWatchEpisode(season.season, episode.episode)}
                      className="glass-effect hover:bg-white/20 rounded-lg p-4 transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Play size={16} className="text-blue-400 group-hover:text-blue-300" />
                        <span className="font-bold">EP {episode.episode}</span>
                      </div>
                      {episode.view_count && (
                        <div className="text-xs text-gray-400">
                          {episode.view_count} views
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnimeDetailPage;

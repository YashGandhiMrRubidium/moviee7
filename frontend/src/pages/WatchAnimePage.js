import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '../components/ui/skeleton';

const WatchAnimePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [anime, setAnime] = useState(null);
  const [episode, setEpisode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSource, setSelectedSource] = useState(0);
  
  const season = searchParams.get('season') || '1';
  const episodeNumber = searchParams.get('episode') || '1';

  useEffect(() => {
    if (slug) {
      fetchAnimeDetails();
      fetchEpisodeDetails();
    }
  }, [slug, season, episodeNumber]);

  const fetchAnimeDetails = async () => {
    try {
      const response = await axios.get(`${API}/anime/details?slug=${slug}`);
      setAnime(response.data.data);
    } catch (error) {
      console.error('Error fetching anime details:', error);
      toast.error('Failed to load anime details');
    }
  };

  const fetchEpisodeDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API}/anime/episode?slug=${slug}&season=${season}&episode=${episodeNumber}`
      );
      setEpisode(response.data.data);
      setSelectedSource(0); // Reset to first source when episode changes
    } catch (error) {
      console.error('Error fetching episode details:', error);
      toast.error('Failed to load episode');
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Skeleton className="w-full h-[60vh] bg-white/5 mb-4" />
          <Skeleton className="w-48 h-6 bg-white/5 mb-4" />
        </div>
      </div>
    );
  }

  if (!episode || !episode.anime_episode_links || episode.anime_episode_links.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p>Episode not found or no video sources available</p>
          <button
            onClick={() => navigate(`/anime/${slug}`)}
            className="mt-4 glass-effect px-6 py-2 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const videoLinks = episode.anime_episode_links || [];
  const currentLink = videoLinks[selectedSource];

  return (
    <div className="min-h-screen bg-black pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button & Title */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(`/anime/${slug}`)}
            className="glass-effect p-3 rounded-full hover:bg-white/20 transition-all duration-300"
            data-testid="back-button"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'Space Mono, monospace' }}>
              {anime?.title || 'Anime'}
            </h1>
            <p className="text-sm text-gray-400">
              Season {season}, Episode {episodeNumber}
            </p>
          </div>
        </div>

        {/* Video Player */}
        <div className="mb-6">
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-black border border-white/10">
            {currentLink && currentLink.link && (
              <iframe
                key={`${slug}-${season}-${episodeNumber}-${selectedSource}`}
                src={currentLink.link}
                className="w-full h-full"
                frameBorder="0"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                data-testid="video-player"
              />
            )}
          </div>
        </div>

        {/* Source Selector */}
        {videoLinks.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
              SELECT SOURCE
            </h2>
            <div className="flex flex-wrap gap-2">
              {videoLinks.map((source, index) => (
                <button
                  key={source.id}
                  onClick={() => setSelectedSource(index)}
                  className={`glass-effect px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedSource === index
                      ? 'bg-white/20 border border-white/30'
                      : 'hover:bg-white/10 border border-white/10'
                  }`}
                  data-testid={`source-${index}`}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-semibold">{source.name}</span>
                    {source.lang && (
                      <span className="text-xs text-gray-400">{source.lang}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Episode Info */}
        {episode.image && (
          <div className="mt-8">
            <img
              src={`https://fireani.me/img/episodes/${episode.image}`}
              alt={`Episode ${episodeNumber}`}
              className="w-full max-w-2xl rounded-lg"
            />
          </div>
        )}

        {/* Episode Stats */}
        <div className="mt-4 flex gap-4 text-sm text-gray-400">
          {episode.view_count && (
            <span>👁️ {episode.view_count} views</span>
          )}
          {episode.like_count !== undefined && (
            <span>👍 {episode.like_count}</span>
          )}
          {episode.dislike_count !== undefined && (
            <span>👎 {episode.dislike_count}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default WatchAnimePage;

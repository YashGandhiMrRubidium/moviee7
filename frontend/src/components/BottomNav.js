import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Heart, Film, Tv, Clapperboard } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/movies', icon: Film, label: 'Movies' },
    { path: '/tv-shows', icon: Tv, label: 'TV Shows' },
    { path: '/anime', icon: Clapperboard, label: 'Anime' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/favorites', icon: Heart, label: 'Favorites' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe">
      <div className="glass-effect border-t border-white/10 backdrop-blur-xl">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center gap-1 px-2 sm:px-3 py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'text-white bg-white/10'
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
                data-testid={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Icon size={20} className={isActive ? 'fill-white' : ''} />
                <span className="text-[10px] sm:text-xs font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BottomNav;
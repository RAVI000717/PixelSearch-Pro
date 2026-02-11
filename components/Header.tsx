
import React, { useState, useEffect } from 'react';
import { Icons } from '../constants';

interface HeaderProps {
  favoritesCount: number;
  onShowHistory: () => void;
  onShowFavorites: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  favoritesCount, 
  onShowHistory, 
  onShowFavorites,
  isDarkMode,
  toggleTheme 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${isScrolled ? 'glass shadow-lg py-3' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">
            P
          </div>
          <h1 className="text-xl font-bold tracking-tight hidden sm:block">
            Pixel<span className="text-blue-500">Search</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={onShowHistory}
            className="p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            title="History"
          >
            <Icons.History />
          </button>
          
          <button 
            onClick={onShowFavorites}
            className="relative p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            title="Favorites"
          >
            <Icons.Heart />
            {favoritesCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900">
                {favoritesCount}
              </span>
            )}
          </button>

          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Theme"
          >
            {isDarkMode ? <Icons.Sun /> : <Icons.Moon />}
          </button>
          
          <button className="hidden sm:block ml-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full transition-all active:scale-95">
            Get Pro
          </button>
        </div>
      </div>
    </header>
  );
};

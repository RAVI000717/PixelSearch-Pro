
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { UnsplashImage, SearchParams, Orientation, ColorFilter, SearchHistory } from './types';
import { ACCESS_KEY, CATEGORIES, Icons } from './constants';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ImageCard } from './components/ImageCard';
import { ImageModal } from './components/ImageModal';
import { FilterModal } from './components/FilterModal';
import { HistoryModal } from './components/HistoryModal';
import { AdSlot } from './components/AdSlot';

const App: React.FC = () => {
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<SearchParams>({
    query: 'creative',
    orientation: Orientation.ANY,
    color: ColorFilter.ANY,
    page: 1
  });
  
  const [favorites, setFavorites] = useState<UnsplashImage[]>(() => {
    const saved = localStorage.getItem('pixelsearch_favs');
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState<SearchHistory[]>(() => {
    const saved = localStorage.getItem('pixelsearch_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeModal, setActiveModal] = useState<'image' | 'filters' | 'history' | null>(null);
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('pixelsearch_theme') === 'dark');
  const [hasMore, setHasMore] = useState(true);

  // Persistence
  useEffect(() => {
    localStorage.setItem('pixelsearch_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('pixelsearch_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pixelsearch_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('pixelsearch_theme', 'light');
    }
  }, [isDarkMode]);

  const fetchImages = useCallback(async (newFilters: SearchParams, append: boolean = false) => {
    try {
      setLoading(true);
      setError(null);
      
      let url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(newFilters.query)}&page=${newFilters.page}&per_page=16&client_id=${ACCESS_KEY}`;
      
      if (newFilters.orientation) url += `&orientation=${newFilters.orientation}`;
      if (newFilters.color) url += `&color=${newFilters.color}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Unsplash API Limit reached or Network error');
      
      const data = await response.json();
      
      if (append) {
        setImages(prev => [...prev, ...data.results]);
      } else {
        setImages(data.results);
      }
      
      setHasMore(data.total_pages > newFilters.page);
      
      // Update history if it's a new search
      if (!append && newFilters.query.trim()) {
        setHistory(prev => {
          const filtered = prev.filter(h => h.query.toLowerCase() !== newFilters.query.toLowerCase());
          return [{ query: newFilters.query, timestamp: Date.now() }, ...filtered].slice(0, 15);
        });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchImages(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (query: string) => {
    const newFilters = { ...filters, query, page: 1 };
    setFilters(newFilters);
    fetchImages(newFilters);
  };

  const handleLoadMore = () => {
    const newFilters = { ...filters, page: filters.page + 1 };
    setFilters(newFilters);
    fetchImages(newFilters, true);
  };

  const toggleFavorite = (image: UnsplashImage) => {
    setFavorites(prev => {
      const exists = prev.find(img => img.id === image.id);
      if (exists) return prev.filter(img => img.id !== image.id);
      return [image, ...prev];
    });
  };

  const showFavorites = () => {
    setImages(favorites);
    setHasMore(false);
  };

  return (
    <div className="min-h-screen">
      <Header 
        favoritesCount={favorites.length}
        onShowHistory={() => setActiveModal('history')}
        onShowFavorites={showFavorites}
        isDarkMode={isDarkMode}
        toggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      <Hero 
        onSearch={handleSearch} 
        onFilterClick={() => setActiveModal('filters')}
      />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Monetization Slot 1: Top Banner */}
        <AdSlot type="banner" position="top" />

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-center mb-8 border border-red-100 dark:border-red-900/50">
            {error}
          </div>
        )}

        <div className="masonry-grid">
          {images.map((img, index) => (
            <React.Fragment key={`${img.id}-${index}`}>
              <div className="masonry-item">
                <ImageCard 
                  image={img} 
                  isFavorite={favorites.some(f => f.id === img.id)}
                  onToggleFavorite={() => toggleFavorite(img)}
                  onClick={() => {
                    setSelectedImage(img);
                    setActiveModal('image');
                  }}
                />
              </div>
              {/* Monetization Slot 2: Native Ad every 8 items */}
              {(index + 1) % 8 === 0 && (
                <div className="masonry-item">
                  <AdSlot type="native" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {images.length === 0 && !loading && (
          <div className="text-center py-20 text-slate-500">
            No images found. Try a different search.
          </div>
        )}

        {hasMore && (
          <div className="flex justify-center mt-12 mb-20">
            <button 
              onClick={handleLoadMore}
              disabled={loading}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95 flex items-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : 'Load More Pixels'}
            </button>
          </div>
        )}

        {/* Monetization Slot 3: Footer Recommendation */}
        <AdSlot type="recommended" position="bottom" />
      </main>

      {/* Modals */}
      {activeModal === 'image' && selectedImage && (
        <ImageModal 
          image={selectedImage} 
          onClose={() => setActiveModal(null)} 
          onToggleFavorite={() => toggleFavorite(selectedImage)}
          isFavorite={favorites.some(f => f.id === selectedImage.id)}
        />
      )}

      {activeModal === 'filters' && (
        <FilterModal 
          filters={filters}
          onApply={(newParams) => {
            const updated = { ...filters, ...newParams, page: 1 };
            setFilters(updated);
            fetchImages(updated);
            setActiveModal(null);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'history' && (
        <HistoryModal 
          history={history}
          onSelect={(q) => {
            handleSearch(q);
            setActiveModal(null);
          }}
          onClear={() => setHistory([])}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { UnsplashImage } from '../types';
import { Icons, UTM, ACCESS_KEY } from '../constants';

interface ImageCardProps {
  image: UnsplashImage;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClick: () => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ 
  image, 
  isFavorite, 
  onToggleFavorite,
  onClick 
}) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDownloading) return;

    try {
      setIsDownloading(true);
      // 1. Mandatory Unsplash Download Tracking
      await fetch(`${image.links.download_location}&client_id=${ACCESS_KEY}`);
      
      // 2. Fetch the image data as a blob to force a true "download" behavior
      // rather than just opening it in a new tab.
      const response = await fetch(image.urls.full);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `pixelsearch-${image.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the object URL
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed', err);
      // Fallback: Open in new tab with force=true if blob fetch fails
      window.open(`${image.urls.full}&force=true`, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-all hover:shadow-2xl hover:-translate-y-1 cursor-zoom-in">
      <img 
        src={image.urls.regular} 
        alt={image.alt_description}
        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        onClick={onClick}
      />
      
      {/* Attribution Overlay Always visible on bottom mobile, hover on desktop */}
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <img 
            src={image.user.profile_image.small} 
            alt={image.user.name} 
            className="w-7 h-7 rounded-full border border-white/30"
          />
          <div className="flex flex-col">
            <a 
              href={`https://unsplash.com/@${image.user.username}?${UTM}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-[11px] font-bold hover:underline truncate max-w-[100px]"
              onClick={(e) => e.stopPropagation()}
            >
              {image.user.name}
            </a>
            <a 
              href={`https://unsplash.com/?${UTM}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 text-[9px] hover:underline"
              onClick={(e) => e.stopPropagation()}
            >
              on Unsplash
            </a>
          </div>
        </div>
        
        <div className="flex gap-2 pointer-events-auto">
           <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            className={`p-2 rounded-lg glass ${isFavorite ? 'text-red-500' : 'text-white'} hover:scale-105 transition-all`}
          >
            <Icons.Heart filled={isFavorite} />
          </button>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className={`p-2 rounded-lg glass text-white hover:bg-white hover:text-blue-600 transition-all ${isDownloading ? 'animate-pulse opacity-70' : ''}`}
          >
            {isDownloading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Icons.Download />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

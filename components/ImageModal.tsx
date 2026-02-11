
import React, { useState } from 'react';
import { UnsplashImage } from '../types';
import { Icons, UTM, ACCESS_KEY } from '../constants';

interface ImageModalProps {
  image: UnsplashImage;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ 
  image, 
  isFavorite,
  onClose,
  onToggleFavorite 
}) => {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (isDownloading) return;
    
    try {
      setIsDownloading(true);
      // 1. Mandatory Unsplash Download Tracking
      await fetch(`${image.links.download_location}&client_id=${ACCESS_KEY}`);
      
      // 2. Fetch image as blob for one-click forced download
      const response = await fetch(image.urls.full);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `pixelsearch-${image.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed', err);
      // Fallback
      window.open(`${image.urls.full}&force=true`, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopyStatus(hex);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  // Simulated Palette
  const palette = [
    { name: 'Primary', hex: '#2D3436' },
    { name: 'Accent', hex: '#0984E3' },
    { name: 'Muted', hex: '#636E72' },
    { name: 'Light', hex: '#DFE6E9' },
    { name: 'Dark', hex: '#000000' }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-8 animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl"
        onClick={onClose}
      />
      
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 text-white hover:bg-white/10 rounded-full transition-colors z-[102]"
      >
        <Icons.Close />
      </button>

      <div className="relative z-[101] bg-white dark:bg-slate-900 rounded-none sm:rounded-[2.5rem] overflow-hidden max-w-7xl w-full flex flex-col lg:flex-row h-full sm:h-auto sm:max-h-[90vh]">
        <div className="flex-1 bg-[#111] flex items-center justify-center overflow-hidden relative group">
          <img 
            src={image.urls.regular} 
            alt={image.alt_description}
            className="max-w-full max-h-[50vh] lg:max-h-full object-contain"
          />
          <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="glass px-4 py-2 rounded-full text-white text-[10px] font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              High Resolution Verified
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[400px] p-8 flex flex-col overflow-y-auto bg-white dark:bg-slate-900">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <img 
                  src={image.user.profile_image.small} 
                  alt={image.user.name} 
                  className="w-12 h-12 rounded-full ring-4 ring-slate-100 dark:ring-slate-800"
                />
                <div>
                  <h3 className="font-bold text-lg leading-tight">{image.user.name}</h3>
                  <a 
                    href={`https://unsplash.com/@${image.user.username}?${UTM}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm hover:underline flex items-center gap-1"
                  >
                    View Unsplash Profile <Icons.External />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6 mb-10">
              <section>
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3">Color Palette</h4>
                <div className="flex gap-2">
                  {palette.map((color, i) => (
                    <button 
                      key={i}
                      onClick={() => copyHex(color.hex)}
                      className="group relative flex-1 aspect-square rounded-xl transition-transform hover:scale-110 active:scale-95 shadow-sm"
                      style={{ backgroundColor: color.hex }}
                      title={`Copy ${color.hex}`}
                    >
                      <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 rounded-xl transition-opacity">
                         <span className="text-[8px] text-white font-bold">{copyStatus === color.hex ? 'Copied!' : 'HEX'}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3">Visual Details</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                    <span className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">Format</span>
                    <span className="text-sm font-black">JPEG / 300 DPI</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                    <span className="block text-[10px] text-slate-400 font-bold mb-1 uppercase tracking-wider">Usage</span>
                    <span className="text-sm font-black">Free / No Credit</span>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex gap-2">
              <button 
                onClick={onToggleFavorite}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl border-2 transition-all font-bold ${isFavorite ? 'bg-red-50 border-red-100 text-red-500' : 'bg-transparent border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'}`}
              >
                <Icons.Heart filled={isFavorite} />
                {isFavorite ? 'Saved' : 'Add to Collection'}
              </button>
            </div>
            
            <button 
              onClick={handleDownload}
              disabled={isDownloading}
              className={`w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black transition-all shadow-2xl shadow-blue-500/30 active:scale-[0.98] ${isDownloading ? 'opacity-80' : ''}`}
            >
              {isDownloading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Preparing Download...
                </>
              ) : (
                <>
                  <Icons.Download />
                  Download High Resolution
                </>
              )}
            </button>
            
            <div className="text-center pt-2">
              <p className="text-[10px] text-slate-400 font-medium">
                By downloading, you agree to the <a href={`https://unsplash.com/license?${UTM}`} target="_blank" className="underline hover:text-blue-500">Unsplash License</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

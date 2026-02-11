
import React, { useState } from 'react';
import { Orientation, ColorFilter, SearchParams } from '../types';
import { Icons } from '../constants';

interface FilterModalProps {
  filters: SearchParams;
  onApply: (params: Partial<SearchParams>) => void;
  onClose: () => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({ filters, onApply, onClose }) => {
  const [orientation, setOrientation] = useState<Orientation>(filters.orientation);
  const [color, setColor] = useState<ColorFilter>(filters.color);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in zoom-in duration-200">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative z-[101] bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl">
        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-bold">Search Filters</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <Icons.Close />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Orientation */}
          <div>
            <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Orientation</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: Orientation.ANY, label: 'All Layouts' },
                { id: Orientation.LANDSCAPE, label: 'Landscape' },
                { id: Orientation.PORTRAIT, label: 'Portrait' },
                { id: Orientation.SQUARISH, label: 'Square' }
              ].map(opt => (
                <button 
                  key={opt.id}
                  onClick={() => setOrientation(opt.id as Orientation)}
                  className={`px-4 py-3 rounded-xl border-2 font-medium transition-all text-sm ${orientation === opt.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Color Palette</label>
            <div className="grid grid-cols-4 gap-3">
              {[
                { id: ColorFilter.ANY, label: 'Any', class: 'bg-slate-200' },
                { id: ColorFilter.RED, label: 'Red', class: 'bg-red-500' },
                { id: ColorFilter.BLUE, label: 'Blue', class: 'bg-blue-500' },
                { id: ColorFilter.GREEN, label: 'Green', class: 'bg-green-500' },
                { id: ColorFilter.YELLOW, label: 'Yellow', class: 'bg-yellow-400' },
                { id: ColorFilter.ORANGE, label: 'Orange', class: 'bg-orange-500' },
                { id: ColorFilter.PURPLE, label: 'Purple', class: 'bg-purple-500' },
                { id: ColorFilter.BLACK_AND_WHITE, label: 'B&W', class: 'bg-gradient-to-r from-black to-white' }
              ].map(opt => (
                <button 
                  key={opt.id}
                  onClick={() => setColor(opt.id as ColorFilter)}
                  className={`relative group flex flex-col items-center gap-1 transition-all ${color === opt.id ? 'scale-110' : 'opacity-60 hover:opacity-100'}`}
                >
                  <div className={`w-10 h-10 rounded-full ${opt.class} shadow-sm border border-white/50 ring-2 ${color === opt.id ? 'ring-blue-500' : 'ring-transparent'}`} />
                  <span className="text-[10px] font-bold uppercase">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => onApply({ orientation, color })}
            className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold shadow-xl transition-all active:scale-[0.98] mt-4"
          >
            Apply Visual Filters
          </button>
        </div>
      </div>
    </div>
  );
};

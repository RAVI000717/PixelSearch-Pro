
import React, { useState } from 'react';
import { Icons, CATEGORIES } from '../constants';

interface HeroProps {
  onSearch: (query: string) => void;
  onFilterClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, onFilterClick }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20 dark:opacity-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-blue-600 to-slate-900 dark:from-white dark:via-blue-400 dark:to-white">
          Visual Inspiration Awaits
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
          Access millions of high-quality, royalty-free images curated for your creative journey.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-8">
          <div className="flex items-center glass rounded-full shadow-2xl p-2 pl-6 focus-within:ring-2 ring-blue-500/50 transition-all">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search high-resolution photos..."
              className="flex-1 bg-transparent border-none outline-none text-lg py-2 placeholder:text-slate-400"
            />
            <div className="flex items-center gap-1">
              <button 
                type="button"
                onClick={onFilterClick}
                className="p-3 text-slate-500 hover:text-blue-500 transition-colors"
                title="Filters"
              >
                <Icons.Filters />
              </button>
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full transition-all shadow-lg active:scale-90"
              >
                <Icons.Search />
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-2">
          <span className="text-sm font-medium text-slate-400 mr-2 py-2">Popular:</span>
          {CATEGORIES.slice(0, 5).map(cat => (
            <button 
              key={cat.id}
              onClick={() => onSearch(cat.id)}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all active:scale-95"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

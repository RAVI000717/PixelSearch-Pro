
import React from 'react';
import { Icons } from '../constants';
import { SearchHistory } from '../types';

interface HistoryModalProps {
  history: SearchHistory[];
  onSelect: (query: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ history, onSelect, onClear, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in zoom-in duration-200">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative z-[101] bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icons.History />
            <h2 className="text-xl font-bold">Recent Searches</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <Icons.Close />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              Your search history is empty.
            </div>
          ) : (
            history.map((h, i) => (
              <button 
                key={i}
                onClick={() => onSelect(h.query)}
                className="w-full text-left p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between group transition-all"
              >
                <div>
                  <span className="block font-semibold text-slate-700 dark:text-slate-200">{h.query}</span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {new Date(h.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500">
                  <Icons.Search />
                </div>
              </button>
            ))
          )}
        </div>

        {history.length > 0 && (
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50">
            <button 
              onClick={onClear}
              className="w-full py-3 text-red-500 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
            >
              Clear All History
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


import React from 'react';

interface AdSlotProps {
  type: 'banner' | 'native' | 'recommended';
  position?: 'top' | 'bottom';
}

export const AdSlot: React.FC<AdSlotProps> = ({ type, position }) => {
  return (
    <div className={`
      w-full overflow-hidden mb-10 transition-all hover:shadow-xl
      ${type === 'banner' ? 'h-32 rounded-3xl bg-gradient-to-r from-slate-900 to-blue-900 border border-slate-800 flex items-center justify-center p-8' : 
        type === 'native' ? 'h-auto rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col' : 
        'h-auto rounded-3xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-10 flex flex-col items-center text-center'}
    `}>
      <div className="flex justify-between items-center w-full mb-3">
        <span className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black">PixelSearch Premium Tool</span>
        <span className="px-2 py-0.5 rounded text-[8px] font-black bg-blue-500 text-white">AD</span>
      </div>
      
      {type === 'banner' && (
        <div className="flex items-center gap-6 w-full max-w-2xl">
          <div className="w-14 h-14 shrink-0 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-400/30">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div className="flex-1">
            <h4 className="text-white font-bold text-lg">AI Mockup Generator Pro</h4>
            <p className="text-slate-400 text-xs">Transform these photos into professional branding mockups instantly.</p>
          </div>
          <button className="px-6 py-3 bg-white text-slate-900 text-xs font-black rounded-xl hover:bg-blue-400 hover:text-white transition-colors">Start Trial</button>
        </div>
      )}

      {type === 'native' && (
        <>
          <div className="w-full aspect-[4/3] bg-slate-100 dark:bg-slate-800 rounded-2xl mb-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-600/20" />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="text-center">
                <span className="text-2xl mb-2 block">🎨</span>
                <span className="text-slate-500 dark:text-slate-400 text-[10px] font-bold leading-tight">PREVIEW YOUR DESIGN<br/>WITH PIXEL STUDIO</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <button className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg">Try Editor</button>
            </div>
          </div>
          <h4 className="text-sm font-black mb-1">PixelStudio Pro Editor</h4>
          <p className="text-[11px] text-slate-500 mb-4">Edit, crop, and add text to your Unsplash downloads with our built-in canvas engine.</p>
          <div className="mt-auto flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-4">
            <span className="text-[10px] text-blue-500 font-black">pixelstudio.app</span>
            <div className="flex gap-2">
               <div className="w-2 h-2 rounded-full bg-slate-200"></div>
               <div className="w-2 h-2 rounded-full bg-slate-200"></div>
               <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            </div>
          </div>
        </>
      )}

      {type === 'recommended' && (
        <div className="max-w-2xl py-4">
          <div className="text-3xl mb-4">💎</div>
          <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Unlock Unlimited Possibilities</h4>
          <p className="text-slate-500 text-sm mb-6 max-w-lg mx-auto">Get exclusive access to the PixelSearch Pro API, batch downloads, and advanced analytics for your branding projects.</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl text-sm shadow-xl hover:scale-105 transition-all">Go Pro – $9/mo</button>
            <button className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-black rounded-2xl text-sm hover:bg-slate-50 transition-all">View Features</button>
          </div>
        </div>
      )}
    </div>
  );
};

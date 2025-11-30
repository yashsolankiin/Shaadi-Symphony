import React, { useState } from 'react';
import { ThemeOptionsResponse } from '../types';
import { Check, Info, AlertTriangle } from 'lucide-react';

interface ThemeSelectionViewProps {
  data: ThemeOptionsResponse;
  onSubmit: (themeIds: string[]) => void;
  isLoading: boolean;
}

const ThemeSelectionView: React.FC<ThemeSelectionViewProps> = ({ data, onSubmit, isLoading }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleTheme = (id: string) => {
    // For this version, assume single select for deep dive, but UI supports multi state
    if (selected.includes(id)) {
      setSelected([]);
    } else {
      setSelected([id]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-wedding-red mb-2">
            Themes for your {data.function_name}
        </h2>
        <p className="text-gray-500 font-sans">{data.selection_instructions}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.themes.map((theme) => {
          const isSelected = selected.includes(theme.theme_id);
          return (
            <div
              key={theme.theme_id}
              onClick={() => toggleTheme(theme.theme_id)}
              className={`relative cursor-pointer group rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                isSelected 
                  ? 'border-wedding-marigold bg-wedding-cream shadow-2xl scale-[1.02]' 
                  : 'border-gray-200 bg-white hover:border-wedding-gold hover:shadow-lg'
              }`}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif font-bold text-wedding-charcoal group-hover:text-wedding-red transition-colors">
                    {theme.name}
                  </h3>
                  {isSelected && (
                    <div className="bg-wedding-marigold text-white p-1 rounded-full">
                      <Check size={20} />
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed font-sans">
                  {theme.summary}
                </p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {theme.mood_words.map(w => (
                      <span key={w} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs uppercase tracking-wider rounded-md font-sans">
                        {w}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 items-center">
                    <span className="text-sm font-bold text-gray-400">Palette:</span>
                    {theme.palette.map((color, i) => (
                      <div key={i} className="flex items-center gap-1">
                         <div 
                            className="w-4 h-4 rounded-full border border-gray-300" 
                            style={{ backgroundColor: color.toLowerCase().includes('marigold') ? '#FFA500' : color.toLowerCase().includes('gold') ? '#D4AF37' : color }}
                         ></div>
                         <span className="text-xs text-gray-500 capitalize">{color}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                    <div>
                        <span className="text-xs text-gray-400 uppercase block mb-1">Budget Fit</span>
                        <span className="text-sm font-medium text-wedding-emerald">{theme.budget_fit}</span>
                    </div>
                     <div>
                        <span className="text-xs text-gray-400 uppercase block mb-1">Difficulty</span>
                        <span className="text-sm font-medium text-wedding-gold">{theme.difficulty}</span>
                    </div>
                  </div>

                  {theme.risk_notes.length > 0 && (
                     <div className="bg-red-50 p-3 rounded-lg flex gap-2 items-start text-xs text-red-700 mt-2">
                        <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                        <p>{theme.risk_notes[0]}</p>
                     </div>
                  )}
                </div>
              </div>
              
              {isSelected && (
                 <div className="absolute inset-x-0 bottom-0 bg-wedding-marigold text-white text-center py-2 font-bold font-sans uppercase tracking-widest text-xs">
                    Selected
                 </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-8 right-8 z-50">
        <button
            onClick={() => onSubmit(selected)}
            disabled={selected.length !== 1 || isLoading}
            className={`shadow-2xl px-8 py-4 rounded-full font-bold transition-all ${
                selected.length === 1 && !isLoading
                ? 'bg-wedding-red text-white hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
        >
            {isLoading ? 'Designing...' : 'Deep Dive into Theme'}
        </button>
      </div>
    </div>
  );
};

export default ThemeSelectionView;

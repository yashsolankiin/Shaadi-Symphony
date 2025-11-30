import React, { useState } from 'react';
import { DiscoveryResponse, Question } from '../types';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

interface DiscoveryViewProps {
  data: DiscoveryResponse;
  onSubmit: (answers: Record<string, any>) => void;
  isLoading: boolean;
}

const DiscoveryView: React.FC<DiscoveryViewProps> = ({ data, onSubmit, isLoading }) => {
  const [answers, setAnswers] = useState<Record<string, any>>({});

  const handleChange = (id: string, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleMultiSelect = (id: string, value: string) => {
    const current = (answers[id] as string[]) || [];
    if (current.includes(value)) {
      handleChange(id, current.filter(item => item !== value));
    } else {
      handleChange(id, [...current, value]);
    }
  };

  const isFormValid = () => {
    return data.questions.every(q => {
      if (!q.required) return true;
      const ans = answers[q.id];
      if (Array.isArray(ans)) return ans.length > 0;
      return ans !== undefined && ans !== '';
    });
  };

  const renderQuestion = (q: Question) => {
    switch (q.type) {
      case 'text':
        return (
          <input
            type="text"
            className="w-full p-4 border-b-2 border-wedding-gold/30 bg-transparent focus:border-wedding-gold outline-none text-xl text-wedding-charcoal placeholder-gray-400 transition-colors font-serif"
            placeholder="Type here..."
            value={answers[q.id] || ''}
            onChange={(e) => handleChange(q.id, e.target.value)}
          />
        );
      
      case 'chips':
      case 'multi':
        return (
          <div className="flex flex-wrap gap-3">
            {q.options?.map(opt => {
              const isSelected = (answers[q.id] || []).includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => handleMultiSelect(q.id, opt)}
                  className={`px-6 py-2 rounded-full border transition-all duration-300 text-lg font-serif ${
                    isSelected 
                      ? 'bg-wedding-marigold text-white border-wedding-marigold shadow-md' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-wedding-gold'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        );

      case 'mcq':
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {q.options?.map(opt => {
                const isSelected = answers[q.id] === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => handleChange(q.id, opt)}
                    className={`p-4 text-left rounded-lg border transition-all duration-300 ${
                      isSelected
                        ? 'bg-wedding-cream border-wedding-gold shadow-md'
                        : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`text-lg font-serif ${isSelected ? 'text-wedding-red' : 'text-gray-700'}`}>
                        {opt}
                    </span>
                  </button>
                );
              })}
            </div>
        );

      case 'this_or_that':
        const [optA, optB] = q.options || ['Option A', 'Option B'];
        const selected = answers[q.id];
        return (
          <div className="flex items-center justify-center gap-4 w-full">
             <button
                onClick={() => handleChange(q.id, optA)}
                className={`flex-1 p-6 rounded-xl border-2 transition-all ${
                    selected === optA ? 'border-wedding-red bg-wedding-red/5' : 'border-gray-200 hover:border-wedding-gold'
                }`}
             >
                <div className="text-xl font-serif text-center">{optA}</div>
             </button>
             <div className="text-gray-400 font-serif italic">vs</div>
             <button
                onClick={() => handleChange(q.id, optB)}
                className={`flex-1 p-6 rounded-xl border-2 transition-all ${
                    selected === optB ? 'border-wedding-red bg-wedding-red/5' : 'border-gray-200 hover:border-wedding-gold'
                }`}
             >
                <div className="text-xl font-serif text-center">{optB}</div>
             </button>
          </div>
        );
      
      case 'slider':
      case 'scale':
        return (
            <div className="w-full px-2">
                <input 
                    type="range" 
                    min="50" 
                    max="1000" 
                    step="10"
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-wedding-gold"
                    value={answers[q.id] || 250}
                    onChange={(e) => handleChange(q.id, parseInt(e.target.value))}
                />
                <div className="text-center mt-2 font-serif text-xl text-wedding-gold">
                    {answers[q.id] || 250} Guests
                </div>
            </div>
        )

      default:
        return <div className="text-red-500">Unsupported type: {q.type}</div>;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-wedding-gold">
        <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
            <div>
                <h2 className="text-3xl font-serif text-wedding-red">{data.gamification.round_name}</h2>
                <div className="text-sm text-gray-500 mt-1 uppercase tracking-wider font-sans">
                    Step {data.gamification.progress.current_step} of {data.gamification.progress.total_steps}
                </div>
            </div>
            <div className="flex items-center gap-2 text-wedding-gold bg-wedding-gold/10 px-4 py-2 rounded-full">
                <Sparkles size={18} />
                <span className="font-bold font-sans text-sm">{data.gamification.xp_offer}</span>
            </div>
        </div>

        <div className="space-y-12">
          {data.questions.map((q) => (
            <div key={q.id} className="space-y-4">
              <label className="block text-xl font-serif text-wedding-charcoal font-medium">
                {q.label} {q.required && <span className="text-wedding-red">*</span>}
              </label>
              {renderQuestion(q)}
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <button
            onClick={() => onSubmit(answers)}
            disabled={!isFormValid() || isLoading}
            className={`group relative px-8 py-3 rounded-full overflow-hidden transition-all duration-300 ${
                !isFormValid() || isLoading 
                ? 'bg-gray-300 cursor-not-allowed' 
                : 'bg-wedding-red hover:bg-red-700 shadow-lg hover:shadow-xl'
            }`}
          >
             <span className="relative z-10 flex items-center gap-2 text-white font-sans font-bold tracking-wide">
                {isLoading ? 'Orchestrating...' : 'Next Step'}
                {!isLoading && <ArrowRight size={18} />}
             </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryView;

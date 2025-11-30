import React from 'react';
import { IdeationPlanResponse } from '../types';
import { Lightbulb, Users, MapPin, Smile, Flower } from 'lucide-react';

interface IdeationViewProps {
  data: IdeationPlanResponse;
  onNext: () => void;
  isLoading: boolean;
}

const IdeationView: React.FC<IdeationViewProps> = ({ data, onNext, isLoading }) => {
  
  const getIconForCluster = (name: string) => {
    if (name.includes('Character')) return <Users className="text-wedding-gold" />;
    if (name.includes('Space')) return <MapPin className="text-wedding-gold" />;
    if (name.includes('Ritual') || name.includes('Action')) return <Flower className="text-wedding-gold" />;
    return <Smile className="text-wedding-gold" />;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <header className="text-center space-y-4">
        <div className="inline-block px-4 py-1 bg-wedding-gold/20 text-wedding-gold rounded-full text-sm font-bold uppercase tracking-widest mb-2">
            Ideation Phase
        </div>
        <h1 className="text-5xl font-serif text-wedding-charcoal">{data.theme.name}</h1>
        <p className="text-xl text-gray-500 font-serif italic max-w-2xl mx-auto">{data.theme.summary}</p>
      </header>

      {/* Keywords Cloud */}
      <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold font-sans text-gray-400 uppercase tracking-widest mb-6">Mood & Cultural Keywords</h3>
        <div className="flex flex-wrap gap-3 justify-center">
            {[...data.keywords.indian_cultural, ...data.keywords.symbols_moods, ...data.keywords.objects].map((k, i) => (
                <span key={i} className="px-4 py-2 bg-gray-50 rounded-lg text-gray-600 font-serif border border-gray-100 hover:border-wedding-gold transition-colors cursor-default">
                    {k}
                </span>
            ))}
        </div>
      </section>

      {/* Clusters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.clusters.map((cluster, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border-l-4 border-wedding-marigold shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                    {getIconForCluster(cluster.name)}
                    <h4 className="font-serif font-bold text-xl text-wedding-charcoal">{cluster.name}</h4>
                </div>
                <ul className="space-y-2">
                    {cluster.items.map((item, i) => (
                        <li key={i} className="text-gray-600 font-sans text-sm border-b border-gray-50 pb-1 last:border-0">{item}</li>
                    ))}
                </ul>
            </div>
        ))}
      </div>

      {/* Concepts */}
      <section>
        <h3 className="text-3xl font-serif text-wedding-red mb-8 text-center">Signature Concepts</h3>
        <div className="space-y-6">
            {data.concepts.map((concept, idx) => (
                <div key={idx} className="bg-gradient-to-r from-wedding-cream to-white p-8 rounded-2xl shadow-md flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-shrink-0 bg-white p-4 rounded-full shadow-inner text-wedding-gold">
                        <Lightbulb size={32} />
                    </div>
                    <div className="flex-grow">
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                            <h4 className="text-2xl font-serif font-bold text-wedding-charcoal">{concept.concept}</h4>
                            <span className="text-sm text-gray-400 font-sans uppercase tracking-widest">{concept.event_area}</span>
                        </div>
                        <p className="text-lg text-gray-700 mb-4">{concept.idea}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div className="bg-white/50 p-3 rounded-lg">
                                <span className="font-bold text-wedding-emerald block mb-1">Why it works</span>
                                {concept.why_it_works}
                            </div>
                            <div className="bg-white/50 p-3 rounded-lg">
                                <span className="font-bold text-wedding-gold block mb-1">Practicality</span>
                                <ul className="list-disc pl-4 text-gray-600">
                                    {concept.practicality_notes.map((n, i) => <li key={i}>{n}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      <div className="flex justify-center pt-8">
        <button
            onClick={onNext}
            disabled={isLoading}
            className="bg-wedding-red text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-red-800 transition-colors flex items-center gap-3"
        >
            {isLoading ? 'Generating Presentation...' : 'Create Presentation Deck'}
            {!isLoading && <ArrowRight />}
        </button>
      </div>

       {/* Helper for missing icon in import */}
       <div className="hidden"><ArrowRight /></div> 
    </div>
  );
};
// Quick Fix for ArrowRight usage inside the component without re-importing
const ArrowRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);

export default IdeationView;

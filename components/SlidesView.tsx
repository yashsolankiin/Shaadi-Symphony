import React from 'react';
import ReactMarkdown from 'react-markdown';
import { SlidesMarkdownResponse } from '../types';
import { Download, ExternalLink, Image as ImageIcon } from 'lucide-react';

interface SlidesViewProps {
  data: SlidesMarkdownResponse;
  onReset: () => void;
}

const SlidesView: React.FC<SlidesViewProps> = ({ data, onReset }) => {
  return (
    <div className="max-w-5xl mx-auto pb-24">
      <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-6">
        <div>
            <h1 className="text-4xl font-serif text-wedding-charcoal">{data.function_name}</h1>
            <h2 className="text-2xl font-serif text-wedding-gold mt-2">{data.theme_name}</h2>
        </div>
        <button 
            onClick={onReset}
            className="text-gray-500 hover:text-wedding-red font-sans text-sm underline"
        >
            Start Over
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Slide Content */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-xl shadow-lg border border-gray-100 prose prose-lg prose-headings:font-serif prose-headings:text-wedding-charcoal prose-p:font-sans prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-wedding-red">
                <ReactMarkdown>{data.markdown}</ReactMarkdown>
            </div>
        </div>

        {/* Sidebar: Visuals & Pinterest */}
        <div className="space-y-6">
            <div className="bg-wedding-charcoal text-white p-6 rounded-xl shadow-xl">
                <h3 className="font-serif text-2xl mb-4 flex items-center gap-2">
                    <ImageIcon size={20} />
                    Visual References
                </h3>
                <p className="text-gray-400 text-sm mb-6">
                    Use these specific search queries on Pinterest to find the exact vibe for this theme.
                </p>

                <div className="space-y-4">
                    {data.reference_image_prompts.map((ref, idx) => (
                        <div key={idx} className="bg-white/10 p-4 rounded-lg hover:bg-white/20 transition-colors">
                            <div className="font-bold text-wedding-gold mb-1">{ref.label}</div>
                            <div className="text-xs text-gray-300 mb-3 line-clamp-2">
                                "{ref.prompt}"
                            </div>
                            <a 
                                href={`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(ref.search_query)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs bg-white text-wedding-charcoal px-3 py-2 rounded-full font-bold hover:bg-gray-200"
                            >
                                <ExternalLink size={12} />
                                Open Pinterest Search
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-wedding-cream p-6 rounded-xl border border-wedding-gold/30">
                <h3 className="font-serif text-xl text-wedding-charcoal mb-4 flex items-center gap-2">
                    <Download size={18} />
                    Export Options
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                    This plan is ready for your planner. Copy the markdown or use the prompts to build your moodboard.
                </p>
                <button 
                    onClick={() => navigator.clipboard.writeText(data.markdown)}
                    className="w-full bg-white border border-wedding-gold text-wedding-gold py-2 rounded-lg text-sm font-bold hover:bg-wedding-gold hover:text-white transition-colors"
                >
                    Copy to Clipboard
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SlidesView;

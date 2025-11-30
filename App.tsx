import React, { useState, useEffect, useCallback } from 'react';
import { generateWeddingPlan } from './services/geminiService';
import { AppResponse, SessionProfile, Message } from './types';
import DiscoveryView from './components/DiscoveryView';
import ThemeSelectionView from './components/ThemeSelectionView';
import IdeationView from './components/IdeationView';
import SlidesView from './components/SlidesView';
import { INITIAL_GREETING } from './constants';

const App: React.FC = () => {
  const [history, setHistory] = useState<Message[]>([]);
  const [currentViewData, setCurrentViewData] = useState<AppResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionProfile, setSessionProfile] = useState<Partial<SessionProfile>>({});

  // Initialize conversation
  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      try {
        const response = await generateWeddingPlan([], "Start the discovery game.");
        setCurrentViewData(response);
        setHistory([{ role: 'model', content: JSON.stringify(response) }]);
      } catch (e) {
        console.error("Initialization failed", e);
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, []);

  const handleDiscoverySubmit = async (answers: Record<string, any>) => {
    setIsLoading(true);
    // Optimistically update local profile (simplified)
    const newProfile = { ...sessionProfile, ...answers };
    setSessionProfile(newProfile);

    const userMessage = JSON.stringify({
        type: "answer_submission",
        answers: answers
    });

    try {
        const newHistory = [...history, { role: 'user', content: userMessage } as Message];
        const response = await generateWeddingPlan(newHistory);
        setHistory([...newHistory, { role: 'model', content: JSON.stringify(response) } as Message]);
        setCurrentViewData(response);
    } catch (e) {
        console.error(e);
    } finally {
        setIsLoading(false);
    }
  };

  const handleThemeSelect = async (selectedIds: string[]) => {
    setIsLoading(true);
    const userMessage = JSON.stringify({
        type: "theme_selection",
        selected_theme_ids: selectedIds
    });
    
    try {
        const newHistory = [...history, { role: 'user', content: userMessage } as Message];
        const response = await generateWeddingPlan(newHistory);
        setHistory([...newHistory, { role: 'model', content: JSON.stringify(response) } as Message]);
        setCurrentViewData(response);
    } catch (e) {
        console.error(e);
    } finally {
        setIsLoading(false);
    }
  };

  const handleIdeationNext = async () => {
     setIsLoading(true);
     const userMessage = JSON.stringify({
         action: "generate_slides"
     });

     try {
         const newHistory = [...history, { role: 'user', content: userMessage } as Message];
         const response = await generateWeddingPlan(newHistory);
         setHistory([...newHistory, { role: 'model', content: JSON.stringify(response) } as Message]);
         setCurrentViewData(response);
     } catch (e) {
         console.error(e);
     } finally {
         setIsLoading(false);
     }
  };

  const renderContent = () => {
    if (!currentViewData) return null;

    switch (currentViewData.view) {
      case 'discovery_questions':
        return (
          <DiscoveryView 
            data={currentViewData} 
            onSubmit={handleDiscoverySubmit} 
            isLoading={isLoading} 
          />
        );
      case 'theme_options':
        return (
          <ThemeSelectionView 
            data={currentViewData} 
            onSubmit={handleThemeSelect} 
            isLoading={isLoading} 
          />
        );
      case 'ideation_plan':
        return (
            <IdeationView 
                data={currentViewData}
                onNext={handleIdeationNext}
                isLoading={isLoading}
            />
        );
      case 'slides_markdown':
        return (
            <SlidesView
                data={currentViewData}
                onReset={() => window.location.reload()}
            />
        );
      case 'wrap_up':
          return <div className="text-center p-20 text-2xl font-serif text-wedding-gold">{currentViewData.message}</div>
      default:
        // Handle intermediate acks or unknown views
        if ((currentViewData as any).next_action === 'ideation_ready') {
             // If backend sends an ack, automatically proceed
             handleThemeSelect((currentViewData as any).selected_theme_ids);
             return <div className="text-center p-20">Great choice! Preparing ideation...</div>;
        }
        return <div className="text-center p-20 text-red-500">Unknown view state</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-wedding-marigold selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-wedding-red rounded-full flex items-center justify-center text-white font-serif font-bold text-xl">S</div>
             <h1 className="text-2xl font-serif text-wedding-charcoal tracking-wide">
                Shaadi<span className="text-wedding-red">Symphony</span>
             </h1>
          </div>
          <div className="text-sm text-gray-400 font-serif italic hidden md:block">
            Your AI Wedding Orchestrator
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {isLoading && !currentViewData && (
             <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
                <div className="w-16 h-16 border-4 border-wedding-gold border-t-transparent rounded-full animate-spin"></div>
                <p className="text-wedding-gold font-serif text-xl animate-pulse">Consulting the archives...</p>
             </div>
        )}
        {renderContent()}
      </main>
      
      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm font-serif">
        <p>&copy; {new Date().getFullYear()} ShaadiSymphony. Curated with ❤️ for Indian Weddings.</p>
      </footer>
    </div>
  );
};

export default App;

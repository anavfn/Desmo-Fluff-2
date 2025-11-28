import React, { useState } from 'react';
import { EMOTIONS } from './constants';
import { Emotion } from './types';
import EmotionButton from './components/EmotionButton';
import ResultCard from './components/ResultCard';
import LoadingOverlay from './components/LoadingOverlay';
import { generateBadQuote, generateSurrealImage } from './services/geminiService';
import { Zap } from 'lucide-react';

const App: React.FC = () => {
  const [selectedEmotionId, setSelectedEmotionId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ imageUrl: string | null; quote: string | null } | null>(null);

  const handleEmotionClick = async (id: string) => {
    setSelectedEmotionId(id);
    setIsGenerating(true);
    
    try {
      // 1. Generate the quote first so we can put it in the image
      const quote = await generateBadQuote([id]);
      
      // 2. Generate the image with the quote integrated
      const imageUrl = await generateSurrealImage([id], quote);

      setResult({ quote, imageUrl });
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSelectedEmotionId(null);
  };

  return (
    <div className="min-h-screen w-full px-4 py-8 md:py-12 max-w-7xl mx-auto flex flex-col relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-10 left-10 w-16 h-16 bg-pop-yellow rounded-full border-4 border-pop-black hidden lg:block animate-wiggle opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-pop-blue rounded-full border-4 border-pop-black hidden lg:block opacity-50"></div>
      
      {/* Header */}
      <header className="text-center mb-8 md:mb-12 relative z-10 flex flex-col items-center">
        <div className="inline-block relative">
          <h1 className="text-6xl md:text-8xl font-comic text-pop-yellow text-stroke-sm md:text-stroke drop-shadow-[4px_4px_0_rgba(0,0,0,1)] transform -rotate-2 relative z-10 leading-none">
            DESMOTIVATIONAL
          </h1>
          <h1 className="text-6xl md:text-8xl font-comic text-white text-stroke-sm md:text-stroke drop-shadow-[4px_4px_0_rgba(0,0,0,1)] transform rotate-1 mt-[-10px] md:mt-[-20px] relative z-20">
            FLUFF
          </h1>
          
          <div className="absolute -top-8 -right-8 text-pop-red animate-pulse">
            <Zap size={48} fill="currentColor" className="drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" />
          </div>
        </div>
        
        <div className="mt-6 inline-block bg-white border-4 border-pop-black px-5 py-2 shadow-hard rotate-1 hover:rotate-0 transition-transform cursor-default">
          <p className="text-sm md:text-base font-bold font-sans text-pop-black uppercase tracking-tight">
            Choose your trauma • Get a weird thing
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center relative z-10 w-full">
        {isGenerating && <LoadingOverlay />}

        {!result ? (
          <div className="w-full max-w-5xl animate-fade-in">
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {EMOTIONS.map((emotion: Emotion) => (
                <EmotionButton
                  key={emotion.id}
                  emotion={emotion}
                  isSelected={selectedEmotionId === emotion.id}
                  onClick={() => handleEmotionClick(emotion.id)}
                />
              ))}
            </div>
          </div>
        ) : (
          <ResultCard 
            imageUrl={result.imageUrl} 
            quote={result.quote} 
            onReset={handleReset} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
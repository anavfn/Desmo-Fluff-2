import React from 'react';
import { Download, RefreshCw, Share2 } from 'lucide-react';

interface ResultCardProps {
  imageUrl: string | null;
  quote: string | null;
  onReset: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ imageUrl, quote, onReset }) => {
  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = 'desmotivational-fluff.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleShare = async () => {
    if (!imageUrl || !quote) return;

    try {
      // Convert base64 image to blob for sharing
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const file = new File([blob], 'desmotivational-fluff.png', { type: 'image/png' });

      if (navigator.share) {
        await navigator.share({
          title: 'Desmotivational Fluff',
          text: quote,
          files: [file],
        });
      } else {
        // Fallback for desktop/unsupported browsers
        await navigator.clipboard.writeText(`"${quote}"`);
        alert('Quote copied to clipboard! (Image sharing not supported on this device)');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback
      try {
        await navigator.clipboard.writeText(`"${quote}"`);
        alert('Quote copied to clipboard!');
      } catch (clipboardError) {
        console.error('Clipboard failed', clipboardError);
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Comic Panel Container */}
      <div className="bg-white p-4 border-4 border-pop-black shadow-hard-lg relative transform rotate-1 transition-transform hover:rotate-0 duration-300">
        
        {/* Header 'WOW' Box */}
        <div className="absolute -top-6 -left-4 bg-pop-yellow border-4 border-pop-black px-4 py-2 transform -rotate-6 z-20 shadow-hard">
           <span className="font-comic text-2xl text-pop-black">VIBE CHECK!</span>
        </div>

        {/* Image Frame */}
        <div className="aspect-square w-full bg-pop-black border-4 border-pop-black overflow-hidden relative group">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="Surreal scene" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white font-comic text-2xl">
              No image generated
            </div>
          )}
          
          {/* Overlay Actions (Desktop Hover) */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
             <button 
              onClick={handleDownload}
              className="p-3 bg-pop-blue border-2 border-pop-black shadow-hard text-white hover:bg-blue-400 transition-colors"
              title="Download Image"
            >
              <Download size={24} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-12 flex flex-col md:flex-row justify-center gap-6 items-center">
        
        {/* Share Button */}
        <button
          onClick={handleShare}
          className="group relative inline-block focus:outline-none focus:ring w-full md:w-auto"
        >
            <span className="absolute inset-0 translate-x-2 translate-y-2 bg-pop-black transition-transform group-hover:translate-x-0 group-hover:translate-y-0"></span>
            <span className="relative border-4 border-pop-black bg-pop-blue px-8 py-3 text-lg font-bold uppercase tracking-widest text-white group-active:text-opacity-75 flex items-center justify-center gap-2 w-full md:w-auto">
            <Share2 size={24} strokeWidth={3} />
            Share Misery
            </span>
        </button>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="group relative inline-block focus:outline-none focus:ring w-full md:w-auto"
        >
            <span className="absolute inset-0 translate-x-2 translate-y-2 bg-pop-black transition-transform group-hover:translate-x-0 group-hover:translate-y-0"></span>
            <span className="relative border-4 border-pop-black bg-pop-red px-8 py-3 text-lg font-bold uppercase tracking-widest text-white group-active:text-opacity-75 flex items-center justify-center gap-2 w-full md:w-auto">
            <RefreshCw size={24} strokeWidth={3} />
            Suffering Round 2
            </span>
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
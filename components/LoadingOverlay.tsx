import React, { useEffect, useState } from 'react';
import { LOADING_MESSAGES } from '../constants';

const LoadingOverlay: React.FC = () => {
  const [message, setMessage] = useState(LOADING_MESSAGES[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prev => {
        const currentIndex = LOADING_MESSAGES.indexOf(prev);
        const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
        return LOADING_MESSAGES[nextIndex];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-pop-cream/90 backdrop-blur-sm">
      <div className="relative animate-bounce">
        {/* Starburst shape behind */}
        <div className="absolute inset-0 bg-pop-yellow w-48 h-48 rounded-full blur-sm opacity-50 animate-pulse"></div>
        <div className="relative bg-pop-red text-white font-comic text-3xl border-4 border-pop-black p-8 shadow-hard rotate-3">
          LOADING...
        </div>
      </div>
      
      <div className="mt-12 bg-white border-4 border-pop-black p-4 shadow-hard -rotate-1 max-w-md text-center">
        <p className="font-comic text-xl text-pop-black uppercase tracking-wide">
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingOverlay;
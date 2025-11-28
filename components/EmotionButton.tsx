import React from 'react';
import { Emotion } from '../types';
import { Check } from 'lucide-react';

interface EmotionButtonProps {
  emotion: Emotion;
  isSelected: boolean;
  onClick: () => void;
}

const EmotionButton: React.FC<EmotionButtonProps> = ({ emotion, isSelected, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative group rounded-full w-24 h-24 md:w-32 md:h-32 transition-all duration-200 ease-out
        border-4 border-pop-black flex flex-col items-center justify-center gap-1
        ${isSelected 
          ? `bg-pop-yellow -translate-y-1 -translate-x-1 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]` 
          : `${emotion.color} hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] shadow-none text-white`}
      `}
    >
      {/* Halftone texture overlay effect */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:4px_4px] opacity-20 pointer-events-none" />

      <span className={`text-4xl md:text-5xl transform transition-transform ${isSelected ? 'scale-110 rotate-12' : 'group-hover:scale-110 group-hover:-rotate-12'}`}>
        {emotion.emoji}
      </span>
      
      <span className={`
        font-comic text-sm md:text-base tracking-wide leading-none text-center px-1 z-10
        ${isSelected ? 'text-pop-black' : 'text-white text-shadow-sm'}
      `}>
        {emotion.label}
      </span>
      
      {/* Checkmark badge for selected state */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 bg-pop-red text-white border-2 border-pop-black rounded-full p-1 animate-bounce">
          <Check size={16} strokeWidth={4} />
        </div>
      )}
    </button>
  );
};

export default EmotionButton;
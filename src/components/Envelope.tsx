import { Mail, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EnvelopeProps {
  isOpen: boolean;
  onClick: () => void;
}

export const Envelope = ({ isOpen, onClick }: EnvelopeProps) => {
  return (
    <div className="relative flex flex-col items-center">
      <div 
        className={cn(
          "relative cursor-pointer transition-all duration-700 touch-manipulation",
          "hover:scale-105 hover:shadow-romantic active:scale-95",
          "p-2 sm:p-4", // Added padding for better touch area
          !isOpen && "animate-pulse"
        )}
        onClick={!isOpen ? onClick : undefined}
        style={{ perspective: '1000px' }}
      >
        {/* Envelope Body */}
        <div className="relative w-28 h-20 sm:w-32 sm:h-24 md:w-40 md:h-32 bg-gradient-romantic rounded-lg shadow-romantic border-2 border-white/30">
          {/* Envelope Flap */}
          <div 
            className={cn(
              "absolute -top-1 left-0 right-0 h-10 sm:h-12 md:h-16 bg-gradient-celebration rounded-t-lg",
              "origin-bottom border-2 border-white/30 border-b-0",
              "transition-all duration-1500 ease-bounce-gentle",
              isOpen && "envelope-opening"
            )}
            style={{ 
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Heart decoration on flap */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Heart 
                className={cn(
                  "w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/80 transition-all duration-500",
                  isOpen && "scale-125 text-heart-red"
                )} 
                fill="currentColor"
              />
            </div>
          </div>

          {/* Mail Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Mail 
              className={cn(
                "w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white transition-all duration-500",
                isOpen && "scale-90 opacity-50"
              )}
            />
          </div>

          {/* Shimmer effect */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",
            "translate-x-[-100%] transition-transform duration-1000",
            !isOpen && "animate-pulse"
          )} />
        </div>
      </div>

      {/* Click instruction */}
      {!isOpen && (
        <p className="mt-4 sm:mt-6 text-sm md:text-base text-muted-foreground animate-bounce px-4 text-center">
          Click to open! 💌
        </p>
      )}
    </div>
  );
};
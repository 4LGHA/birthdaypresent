import { useState } from 'react';
import { Envelope } from '@/components/Envelope';
import { BirthdayMessage } from '@/components/BirthdayMessage';
import { FloatingElements } from '@/components/FloatingElements';

const Index = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleEnvelopeClick = () => {
    setIsEnvelopeOpen(true);
    // Delay celebration elements to sync with message appearance
    setTimeout(() => {
      setShowCelebration(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-background relative overflow-hidden flex items-center justify-center">
      {/* SEO Meta tags handled by HTML head */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center">
          {!isEnvelopeOpen && (
            <>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-romantic bg-clip-text text-transparent animate-pulse leading-tight px-2">
                You Have a Special Surprise!
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 sm:mb-12 font-light px-4">
                Click the envelope to reveal your birthday message ✨
              </p>
            </>
          )}
          
          <div className="relative">
            <Envelope 
              isOpen={isEnvelopeOpen} 
              onClick={handleEnvelopeClick}
            />
            
            {isEnvelopeOpen && (
              <BirthdayMessage />
            )}
          </div>
        </div>
      </main>

      {/* Floating celebration elements */}
      {showCelebration && <FloatingElements />}

      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-warm-pink/20 rounded-full blur-xl float-slow" />
        <div className="absolute top-32 right-16 w-16 h-16 bg-soft-lavender/30 rounded-full blur-lg float-delayed" />
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-rose-gold/20 rounded-full blur-2xl float-animation" />
        <div className="absolute bottom-32 right-1/3 w-12 h-12 bg-celebration-gold/25 rounded-full blur-lg float-slow" />
      </div>
    </div>
  );
};

export default Index;
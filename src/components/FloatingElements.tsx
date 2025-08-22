import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export const FloatingElements = () => {
  const [elements, setElements] = useState<Array<{ id: number; type: 'heart' | 'balloon'; style: any }>>([]);

  useEffect(() => {
    // Create floating elements periodically
    const interval = setInterval(() => {
      const newElement = {
        id: Date.now() + Math.random(),
        type: Math.random() > 0.5 ? 'heart' : 'balloon' as 'heart' | 'balloon',
        style: {
          left: `${Math.random() * 90 + 5}%`,
          animationDelay: `${Math.random() * 2}s`,
          animationDuration: Math.random() > 0.5 ? '4s' : '6s',
        }
      };

      setElements(prev => [...prev, newElement]);

      // Remove element after animation completes
      setTimeout(() => {
        setElements(prev => prev.filter(el => el.id !== newElement.id));
      }, 7000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {elements.map(element => (
        <div
          key={element.id}
          className={`absolute bottom-0 ${
            element.type === 'heart' ? 'heart-floating' : 'balloon-rising'
          }`}
          style={element.style}
        >
          {element.type === 'heart' ? (
            <Heart 
              className="w-6 h-6 text-heart-red drop-shadow-lg" 
              fill="currentColor"
            />
          ) : (
            <div className="relative">
              {/* Balloon */}
              <div 
                className={`w-8 h-10 rounded-full shadow-float ${
                  Math.random() > 0.5 
                    ? 'bg-warm-pink' 
                    : Math.random() > 0.5 
                      ? 'bg-soft-lavender' 
                      : 'bg-celebration-gold'
                }`}
              />
              {/* Balloon string */}
              <div className="absolute top-10 left-1/2 w-px h-8 bg-foreground/30 transform -translate-x-1/2" />
            </div>
          )}
        </div>
      ))}

      {/* Additional static floating decorations */}
      <div className="absolute top-1/4 left-1/4 text-6xl opacity-30 float-animation">🎈</div>
      <div className="absolute top-1/3 right-1/4 text-4xl opacity-40 float-delayed">⭐</div>
      <div className="absolute top-1/2 left-1/6 text-5xl opacity-35 float-slow">🎉</div>
      <div className="absolute top-2/3 right-1/6 text-4xl opacity-30 float-animation">✨</div>
      <div className="absolute bottom-1/4 left-1/3 text-5xl opacity-40 float-delayed">🎂</div>
      <div className="absolute bottom-1/3 right-1/3 text-3xl opacity-35 float-slow">🎊</div>
    </div>
  );
};
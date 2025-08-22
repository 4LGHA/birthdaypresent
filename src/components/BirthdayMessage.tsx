import { Sparkles } from 'lucide-react';

export const BirthdayMessage = () => {
  return (
    <div className="message-appearing mt-4 sm:mt-8 max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-card/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-romantic border border-white/20">
        <div className="flex items-center justify-center mb-4 sm:mb-6">
          <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-celebration-gold mr-2 sm:mr-3 flex-shrink-0" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-romantic bg-clip-text text-transparent text-center">
            Happy Birthday!
          </h2>
          <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-celebration-gold ml-2 sm:ml-3 flex-shrink-0" />
        </div>
        
        <div className="space-y-4 sm:space-y-6 text-foreground/90 leading-relaxed">
          <p className="text-base sm:text-lg md:text-xl text-center font-medium text-primary">
            🎉 Hello mahal, happy birthday! 🎉
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-left">
            22 ka na, ang bilis ng panahon. Gusto ko lang sabihin na sobra akong proud na proud sa yo, 
            at mahal na mahal kita. Ang dami mong pinagdaanan at patuloy mo pa ring nilalabanan lahat 
            ng pagsubok. Isa kang tunay na strong woman na hinahangaan ko.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-left">
            Alam ko hindi madali ang lahat, pero andito lang ako palagi para maging sandalan mo, 
            kakampi mo, at number one supporter mo. Lahat ng hirap at pagod mo, nakikita ko at mas 
            lalo kitang minamahal dahil sa lakas at tapang mo.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-left">
            Basta ipagpatuloy mo lang ang pangarap mo mahal, malayo na ang narating mo at mas malayo 
            pa ang mararating mo. Gusto ko lang na malaman mo na sa bawat laban, hindi ka nag iisa 
            ako ang kakampi mo, tagasuporta mo, at pinakamalaking fan mo.
          </p>
          
          <p className="text-sm sm:text-base md:text-lg text-left">
            Lagi mong tatandaan na mahal na mahal kita at walang araw na hindi ako nagpapasalamat 
            dahil ikaw ang kasama ko. Masaya ako na ako ang kasama mo habang tinutupad mo ang mga 
            pangarap mo.
          </p>
          
          <div className="text-center pt-3 sm:pt-4 border-t border-primary/20">
            <p className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-celebration bg-clip-text text-transparent leading-tight">
              Happy birthday ulit mahal, cheers sa bagong taon ng buhay mo! 🎂✨
            </p>
            <p className="text-base sm:text-lg mt-2 text-muted-foreground italic">
              I love you so much, my love 😘🥰💓
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
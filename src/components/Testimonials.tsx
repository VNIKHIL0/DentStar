import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Emma Richardson",
    treatment: "Cosmetic Veneers",
    text: "I used to hide my smile in photos. The team at DentStar didn't just fix my teeth; they gave me back my confidence. The entire experience felt like visiting a luxury spa rather than a clinic.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "James Chen",
    treatment: "Invisalign",
    text: "Incredibly professional and genuinely caring. The technology they use is state-of-the-art, and everything was explained to me clearly. No pain, no stress.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Sophia Martinez",
    treatment: "General Care",
    text: "As someone with severe dental anxiety, I can honestly say I look forward to my appointments now. The environment is so calming and the staff is incredibly gentle.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Marcus Thorne",
    treatment: "Dental Implants",
    text: "Life-changing results. From the initial consultation to the final fitting, the precision and care were simply unmatched. Worth every single penny.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  // Duplicate array for seamless infinite scroll
  const marqueeItems = [...reviews, ...reviews];

  return (
    <section id="reviews" className="py-20 md:py-32 bg-background relative z-10 overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-12 md:mb-16 text-center">
        <span className="text-primary font-bold uppercase tracking-widest text-xs md:text-sm mb-3 md:mb-4 block">
          Patient Stories
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-medium leading-tight">
          Don't just take <span className="italic text-muted">our word for it.</span>
        </h2>
      </div>

      <div className="relative w-full flex overflow-hidden">
        {/* Left/Right fading gradients */}
        <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        <div className="flex gap-4 md:gap-6 animate-marquee w-max px-4">
          {marqueeItems.map((review, i) => (
            <div 
              key={i} 
              className="w-[280px] sm:w-[350px] md:w-[500px] flex-shrink-0 bg-card rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 border border-border/50 shadow-xl hover:border-primary/50 transition-colors duration-300"
            >
              <div className="flex gap-1 mb-4 md:mb-6 text-primary">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} className="md:w-5 md:h-5" fill="currentColor" />
                ))}
              </div>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-6 md:mb-8 text-foreground/90 font-medium">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3 md:gap-4 mt-auto">
                <img src={review.img} alt={review.name} className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover shadow-md" />
                <div>
                  <h4 className="font-bold text-base md:text-lg">{review.name}</h4>
                  <p className="text-muted text-xs md:text-sm">{review.treatment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

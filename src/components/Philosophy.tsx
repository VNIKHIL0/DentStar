import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return;
    
    // Parallax effect on the background image
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 20, // move image down slowly
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="relative py-24 md:py-48 overflow-hidden">
      {/* Background Parallax Image */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          ref={imageRef}
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Clinic" 
          className="w-full h-[120%] object-cover opacity-60 -top-[10%] relative" 
        />
      </div>

      {/* Glassmorphic Content Panel */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 flex justify-center md:justify-end">
        <div className="w-full sm:w-[90%] md:w-[70%] lg:w-[50%] glass rounded-[2rem] md:rounded-[3rem] p-8 sm:p-10 md:p-16 shadow-2xl border border-white/10 backdrop-blur-xl">
          <span className="text-primary font-bold uppercase tracking-widest text-xs md:text-sm mb-4 md:mb-6 block">
            Our Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-medium leading-tight mb-6 md:mb-8 text-white">
            Dentistry, <br className="hidden sm:block"/>
            <span className="italic text-primary drop-shadow-none">Reimagined.</span>
          </h2>
          
          <div className="space-y-4 md:space-y-6 text-base md:text-lg text-black/90 font-medium">
            <p>
              For decades, the dental chair has been synonymous with anxiety. We believe it should be a place of empowerment, artistry, and absolute comfort.
            </p>
            <p>
              By combining state-of-the-art 3D diagnostics with a luxury, hospitality-first approach, we've removed the clinical coldness from dentistry and replaced it with genuine warmth and world-class precision.
            </p>
          </div>

          <div className="mt-8 md:mt-12 flex items-center gap-4 md:gap-6">
            <img 
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop" 
              alt="Dr. Sarah Jenkins" 
              className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-primary"
            />
            <div>
              <p className="font-display font-medium text-lg md:text-xl text-white">Dr. Sarah Jenkins</p>
              <p className="text-primary text-xs md:text-sm font-medium tracking-wide">FOUNDER & LEAD DENTIST</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

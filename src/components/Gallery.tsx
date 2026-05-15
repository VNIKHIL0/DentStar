import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  { id: 1, src: '/video/tooth.mp4', isVideo: true, title: 'Precision Engineering' },
  { id: 2, src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop', isVideo: false, title: 'Cosmetic Artistry' },
  { id: 3, src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop', isVideo: false, title: 'Patient Comfort' },
  { id: 4, src: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop', isVideo: false, title: 'Modern Facilities' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scroll = scrollRef.current;
    
    if (!section || !scroll) return;

    // Calculate how far to scroll left
    const getScrollAmount = () => {
      let scrollWidth = scroll.scrollWidth;
      return -(scrollWidth - window.innerWidth);
    };

    const ctx = gsap.context(() => {
      const tween = gsap.to(scroll, {
        x: getScrollAmount,
        ease: "none"
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="transformations" className="h-screen bg-background relative z-10 overflow-hidden flex items-center">
      <div className="absolute top-12 md:top-24 left-6 md:left-24 z-20">
        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
          Clinical Excellence
        </span>
        <h2 className="text-4xl md:text-6xl font-display font-medium leading-tight">
          The art of the <span className="italic text-muted">perfect smile.</span>
        </h2>
      </div>

      {/* Horizontal Scroll Container */}
      <div ref={scrollRef} className="flex gap-8 px-6 md:px-24 mt-24 items-center h-[60vh]">
        {images.map((item, index) => (
          <div 
            key={item.id} 
            className="relative flex-shrink-0 w-[80vw] md:w-[40vw] h-full rounded-[2rem] overflow-hidden group"
          >
            {item.isVideo ? (
              <video 
                src={item.src} 
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                autoPlay 
                muted 
                loop 
                playsInline
              />
            ) : (
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
              />
            )}
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <h3 className="text-white text-2xl font-display font-medium">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

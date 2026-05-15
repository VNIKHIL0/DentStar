import React, { useState, useRef } from 'react';

export default function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [clipPercentage, setClipPercentage] = useState(50);

  // Professional high-quality dental transformation images
  const beforeImg = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop"; 
  const afterImg = "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop";

  const handleMove = (clientX: number) => {
    if(containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setClipPercentage(percentage);
    }
  };

  return (
    <section id="transformations" className="py-32 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
            Real Results
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-medium leading-tight">
            See the <span className="italic text-muted">transformation.</span>
          </h2>
        </div>

        <div 
          ref={containerRef}
          className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-[2rem] overflow-hidden cursor-ew-resize select-none touch-none bg-card shadow-2xl"
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0">
            <img src={afterImg} alt="After" className="w-full h-full object-cover" draggable={false} />
            <div className="absolute bottom-6 right-6 glass px-6 py-3 rounded-full text-sm font-medium z-10 text-foreground shadow-lg">After</div>
          </div>

          {/* Before Image (Clipped via CSS clipPath) */}
          <div 
            className="absolute inset-0 z-10"
            style={{ clipPath: `inset(0 ${100 - clipPercentage}% 0 0)` }}
          >
            <img src={beforeImg} alt="Before" className="w-full h-full object-cover" draggable={false} />
            <div className="absolute bottom-6 left-6 glass px-6 py-3 rounded-full text-sm font-medium z-10 text-foreground shadow-lg">Before</div>
          </div>

          {/* Draggable Slider Line */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
            style={{ left: `${clipPercentage}%`, transform: 'translateX(-50%)' }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
              <div className="flex gap-1">
                <div className="w-1 h-5 bg-muted/30 rounded-full" />
                <div className="w-1 h-5 bg-muted/30 rounded-full" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

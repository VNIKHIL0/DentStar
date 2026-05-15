import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const statsRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 bg-background relative z-10">
      {/* Marquee */}
      <div className="flex overflow-hidden whitespace-nowrap mb-24 border-y border-border py-6 bg-card" ref={marqueeRef}>
        <div className="flex animate-scroll-left min-w-full gap-16 px-8 items-center text-muted font-medium text-lg uppercase tracking-widest">
          <span>American Dental Association</span>
          <span className="text-primary">•</span>
          <span>Top Rated Clinic 2024</span>
          <span className="text-primary">•</span>
          <span>Invisalign Diamond Provider</span>
          <span className="text-primary">•</span>
          <span>Board Certified Surgeons</span>
          <span className="text-primary">•</span>
        </div>
        <div className="flex animate-scroll-left min-w-full gap-16 px-8 items-center text-muted font-medium text-lg uppercase tracking-widest" aria-hidden="true">
          <span>American Dental Association</span>
          <span className="text-primary">•</span>
          <span>Top Rated Clinic 2024</span>
          <span className="text-primary">•</span>
          <span>Invisalign Diamond Provider</span>
          <span className="text-primary">•</span>
          <span>Board Certified Surgeons</span>
          <span className="text-primary">•</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-6" ref={statsRef}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-border">
          <div className="stat-item flex flex-col items-center justify-center">
            <span className="text-5xl md:text-6xl font-display font-medium text-foreground mb-2">15k+</span>
            <span className="text-sm uppercase tracking-widest text-muted">Smiles Transformed</span>
          </div>
          <div className="stat-item flex flex-col items-center justify-center">
            <span className="text-5xl md:text-6xl font-display font-medium text-foreground mb-2">20+</span>
            <span className="text-sm uppercase tracking-widest text-muted">Years of Excellence</span>
          </div>
          <div className="stat-item flex flex-col items-center justify-center">
            <span className="text-5xl md:text-6xl font-display font-medium text-foreground mb-2">4.9★</span>
            <span className="text-sm uppercase tracking-widest text-muted">Google Reviews</span>
          </div>
          <div className="stat-item flex flex-col items-center justify-center">
            <span className="text-5xl md:text-6xl font-display font-medium text-foreground mb-2">100%</span>
            <span className="text-sm uppercase tracking-widest text-muted">Pain-Free Promise</span>
          </div>
        </div>
      </div>
    </section>
  );
}

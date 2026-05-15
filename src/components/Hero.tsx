import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 120;
const currentFrame = (index: number) => `/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`;

export default function Hero() {
  const { openBooking } = useBooking();
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    // Preload Images
    const images: HTMLImageElement[] = [];
    const frameObj = { current: 0 };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    // Function to draw image covering the canvas (like object-fit: cover)
    const renderCanvas = (img: HTMLImageElement) => {
      if (!img || !img.complete) return;
      
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      let renderWidth, renderHeight, x, y;

      if (canvasRatio > imgRatio) {
        renderWidth = canvas.width;
        renderHeight = canvas.width / imgRatio;
        x = 0;
        y = (canvas.height - renderHeight) / 2;
      } else {
        renderWidth = canvas.height * imgRatio;
        renderHeight = canvas.height;
        x = (canvas.width - renderWidth) / 2;
        y = 0;
      }
      
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, x, y, renderWidth, renderHeight);
    };

    // Initial load handling
    images[0].onload = () => {
      renderCanvas(images[0]);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderCanvas(images[frameObj.current]);
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // trigger initially

    const ctx = gsap.context(() => {
      // Create a single master timeline for the entire pinned section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=4000",
          pin: true,
          scrub: 0.5, // slightly smoothed scrubbing
        }
      });

      // 1. Canvas Frame Animation (runs from start to finish)
      tl.to(frameObj, {
        current: frameCount - 1,
        snap: "current",
        ease: "none",
        duration: 10, // Arbitrary duration to map the timeline easily
        onUpdate: () => {
          renderCanvas(images[frameObj.current]);
        }
      }, 0); // Start at exactly 0

      // Hide text2 and text3 initially
      gsap.set([text2Ref.current, text3Ref.current], { opacity: 0 });

      // 2. Typography Cross-fade Animation synchronized with the 10-second timeline
      // Text 1 fades out between 1.5s and 2.5s
      tl.to(text1Ref.current, { opacity: 0, duration: 1, ease: "power1.inOut" }, 1.5);

      // Text 2 fades in between 3s and 4s, holds, then fades out between 6s and 7s
      tl.fromTo(text2Ref.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 3);
      tl.to(text2Ref.current, { opacity: 0, duration: 1, ease: "power1.inOut" }, 6);

      // Text 3 fades in between 7.5s and 8.5s and stays until the end
      tl.fromTo(text3Ref.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 7.5);

    }, sectionRef);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen bg-background overflow-hidden">
      
      {/* Canvas for Image Sequence */}
      <div className="absolute inset-0 z-0">
        <canvas 
          ref={canvasRef}
          className="w-full h-full"
        />
        {/* Overlay gradient to ensure text readability */}
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>

      {/* Container for Centered Typography Panels */}
      <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-6 flex items-center justify-center">
        
        {/* SLIDE 1 */}
        <div ref={text1Ref} className="absolute w-full px-4 md:px-6 flex flex-col items-center text-center pointer-events-none">
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-medium leading-[1.1] tracking-tight mb-6 md:mb-8 text-white drop-shadow-lg">
            "We believe every smile <br/>
            tells a <span className="italic text-primary drop-shadow-none">beautiful story.</span>"
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pointer-events-auto">
            <button onClick={openBooking} className="bg-white text-black hover:bg-primary hover:text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 flex items-center gap-2 group shadow-xl">
              Begin Journey
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* SLIDE 2 - Blue Gradient Theme */}
        <div ref={text2Ref} className="absolute w-full px-4 md:px-6 flex flex-col items-center text-center pointer-events-none">
          <h3 className="text-3xl sm:text-4xl md:text-7xl font-display font-medium leading-[1.1] tracking-tight mb-4 md:mb-6 text-white drop-shadow-lg">
            Transform your smile. <br/>
            <span className="italic bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text drop-shadow-none">Elevate your confidence.</span>
          </h3>
          
          <p className="text-base sm:text-lg md:text-2xl text-white/90 max-w-3xl drop-shadow-md">
            Stop hiding your teeth in photos. Our advanced cosmetic dentistry gives you a flawless, natural-looking smile in just a few completely painless visits.
          </p>
        </div>

        {/* SLIDE 3 - Sunset Gradient Theme */}
        <div ref={text3Ref} className="absolute w-full px-4 md:px-6 flex flex-col items-center text-center pointer-events-none">
          <h3 className="text-3xl sm:text-4xl md:text-7xl font-display font-medium leading-[1.1] tracking-tight mb-4 md:mb-6 text-white drop-shadow-lg">
            Ready to experience <br/>
            <span className="italic bg-gradient-to-r from-rose-400 to-orange-400 text-transparent bg-clip-text drop-shadow-none">the DentStar difference?</span>
          </h3>
          
          <p className="text-base sm:text-lg md:text-2xl text-white/90 max-w-2xl drop-shadow-md mb-6 md:mb-8">
            Join thousands of happy patients who actually look forward to the dentist. Secure your spot today for a VIP consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 pointer-events-auto">
            <button onClick={openBooking} className="bg-white text-black hover:bg-primary hover:text-white px-10 py-5 rounded-full font-medium text-xl transition-all duration-300 flex items-center gap-2 group shadow-xl">
              Book Your Visit Now
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>

      {/* Persistent Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-white/70"
      >
        <span className="text-xs uppercase tracking-widest font-medium">Keep scrolling</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/70 to-transparent" />
      </motion.div>
    </section>
  );
}

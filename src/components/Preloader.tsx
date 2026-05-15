import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    });

    let progressVal = { val: 0 };
    tl.to(progressVal, {
      val: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.round(progressVal.val));
      }
    })
    .to(".preloader-text", { y: -50, opacity: 0, duration: 0.5, ease: "power2.in" })
    .to(".preloader-container", {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut"
    });

  }, [onComplete]);

  return (
    <div className="preloader-container fixed inset-0 z-[999] flex flex-col items-center justify-center bg-background text-foreground">
      <div className="preloader-text flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">
          <span className="text-primary">Dent</span>Star
        </h1>
        <div className="text-2xl font-mono">{progress}%</div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import { ThemeProvider } from './components/ThemeProvider';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Philosophy from './components/Philosophy';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import { BookingProvider } from './context/BookingContext';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <BookingProvider>
      <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
        <ThemeProvider defaultTheme="dark">
          {loading && <Preloader onComplete={() => setLoading(false)} />}
          <main className="min-h-screen relative w-full selection:bg-primary/30 selection:text-primary overflow-hidden">
            <Navbar />
            <Hero />
            <Stats />
            <Services />
            <Philosophy />
            <BeforeAfter />
            <Testimonials />
            <Footer />
          </main>
        </ThemeProvider>
      </ReactLenis>
    </BookingProvider>
  );
}

export default App;

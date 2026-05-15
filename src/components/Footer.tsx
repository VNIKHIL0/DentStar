import React from 'react';
import { ArrowRight, Hash, AtSign, Globe } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="bg-background relative z-10 pt-20 md:pt-32 pb-8 md:pb-12 overflow-hidden border-t border-border">
      
      {/* Big CTA Area */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-20 md:mb-32">
        <div className="bg-card rounded-[2rem] md:rounded-[3rem] p-8 sm:p-12 md:p-24 text-center border border-border/50 shadow-2xl relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute -top-24 -right-24 w-64 md:w-96 h-64 md:h-96 bg-primary/10 rounded-full blur-2xl md:blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 md:w-96 h-64 md:h-96 bg-primary/10 rounded-full blur-2xl md:blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-display font-medium leading-tight mb-4 md:mb-8">
              Ready for your <br className="md:hidden" /><span className="italic text-primary">best smile?</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto mb-8 md:mb-12">
              Book a consultation today and discover what modern, anxiety-free dentistry feels like.
            </p>
            <button onClick={openBooking} className="w-full sm:w-auto bg-foreground text-background hover:bg-primary hover:text-white px-6 md:px-10 py-4 md:py-5 rounded-full font-medium text-lg md:text-xl transition-all duration-300 flex items-center justify-center gap-2 mx-auto group">
              Book Appointment
              <ArrowRight size={20} className="md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          
          <div className="sm:col-span-2 md:col-span-1">
            <div className="text-2xl md:text-3xl font-display font-bold tracking-tight mb-4 md:mb-6">
              <span className="text-primary">Dent</span>Star
            </div>
            <p className="text-sm md:text-base text-muted mb-6">
              Redefining the dental experience with luxury, technology, and artistry.
            </p>
            <div className="flex gap-4 text-muted">
              <a href="#" className="hover:text-primary transition-colors"><Hash size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><AtSign size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Globe size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Treatments</h4>
            <ul className="space-y-4 text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">Cosmetic Artistry</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Invisalign & Ortho</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Surgical Implants</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">General Wellness</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Clinic</h4>
            <ul className="space-y-4 text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">Our Philosophy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">The Doctors</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Patient Reviews</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Visit Us</h4>
            <ul className="space-y-4 text-muted">
              <li>123 Luxury Ave, Suite 400<br />New York, NY 10012</li>
              <li className="pt-2">
                <a href="tel:+12125550199" className="hover:text-primary transition-colors font-medium text-foreground">
                  (212) 555-0199
                </a>
              </li>
              <li>
                <a href="mailto:hello@dentstar.com" className="hover:text-primary transition-colors">
                  hello@dentstar.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border text-sm text-muted">
          <p>© 2025 DentStar Clinic. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

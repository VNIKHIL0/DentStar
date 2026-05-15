import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[101] px-4"
          >
            <div className="bg-card border border-border/50 shadow-2xl rounded-3xl p-8 relative overflow-hidden">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 w-10 h-10 bg-foreground/5 hover:bg-foreground/10 rounded-full flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-3xl font-display font-medium mb-2">Book your visit</h2>
              <p className="text-muted mb-8">Take the first step towards your perfect smile.</p>
              
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email Address</label>
                  <input type="email" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="john@example.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Treatment Interest</label>
                  <select className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
                    <option>Cosmetic Dentistry</option>
                    <option>Invisalign / Ortho</option>
                    <option>Implants</option>
                    <option>General Checkup</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-primary text-white hover:bg-primary-dark py-4 rounded-xl font-medium text-lg transition-colors mt-4 shadow-lg shadow-primary/25">
                  Request Appointment
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

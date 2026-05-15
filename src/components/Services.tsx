import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Smile, Shield, HeartPulse, Clock } from 'lucide-react';

const services = [
  {
    title: 'Cosmetic Artistry',
    desc: 'Transformative veneers, bonding, and professional brightening for a flawless, natural smile.',
    icon: <Sparkles size={24} />,
    colSpan: 'md:col-span-2',
    img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Invisalign & Ortho',
    desc: 'Invisible, comfortable alignment for adults and teens.',
    icon: <Smile size={24} />,
    colSpan: 'md:col-span-1',
    img: 'https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Surgical Implants',
    desc: 'Permanent, life-changing restorations using 3D guided precision technology.',
    icon: <Shield size={24} />,
    colSpan: 'md:col-span-1',
    img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'General Wellness',
    desc: 'Comprehensive cleanings, exams, and preventative care.',
    icon: <HeartPulse size={24} />,
    colSpan: 'md:col-span-1',
    img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Emergency Care',
    desc: 'Same-day appointments for when you need us most. We are always here for you.',
    icon: <Clock size={24} />,
    colSpan: 'md:col-span-1',
    bg: 'bg-primary text-white',
    img: '' // Solid color accent card
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background relative z-10 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <div className="mb-12 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
          <div className="max-w-3xl">
            <span className="text-primary font-bold uppercase tracking-widest text-xs md:text-sm mb-4 block">
              Our Expertise
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium leading-[1.1] tracking-tight">
              Precision care for every stage of your <span className="italic text-muted">smile's journey.</span>
            </h2>
          </div>
          <div>
            <button className="w-full md:w-auto border border-border hover:border-primary text-foreground hover:bg-primary hover:text-white px-8 py-3 md:py-4 rounded-full font-medium transition-all duration-300">
              View All Services
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[350px]">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`${service.bg ? service.bg : 'bg-card'} ${service.colSpan} rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 lg:p-10 flex flex-col justify-between border border-border/50 hover:shadow-2xl transition-all duration-500 group overflow-hidden relative isolate cursor-pointer`}
            >
              {/* Background Image Reveal */}
              {service.img && (
                <div className="absolute inset-0 z-0">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700 ease-out opacity-0 group-hover:opacity-40" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              )}

              <div className={`relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-[1rem] md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 transition-transform duration-500 group-hover:scale-110 ${service.bg ? 'bg-white/20 text-white' : 'bg-background text-primary border border-border/50 shadow-lg'}`}>
                {service.icon}
              </div>
              <div className="relative z-10 mt-auto transform group-hover:-translate-y-2 transition-transform duration-500">
                <h3 className="text-2xl md:text-3xl font-display font-medium mb-2 md:mb-3">{service.title}</h3>
                <p className={`text-base md:text-lg ${service.bg ? 'text-white/90' : 'text-muted group-hover:text-foreground/90 transition-colors duration-500'}`}>
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

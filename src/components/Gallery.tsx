import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryItems } from '../data';
import { Maximize2, X, ChevronLeft, ChevronRight, Image } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Training' | 'Youth' | 'Celebrations'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Training', 'Youth', 'Celebrations'] as const;

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const openLightbox = (src: string) => {
    const globalIndex = galleryItems.findIndex((item) => item.src === src);
    if (globalIndex !== -1) {
      setLightboxIndex(globalIndex);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prevIndex) => (prevIndex! + 1) % galleryItems.length);
    }
  };

  const prevImage = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prevIndex) => (prevIndex! - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="gallery" className="relative overflow-hidden bg-brand-dark py-24 lg:py-32">
      <div className="absolute top-1/3 left-0 h-96 w-96 rounded-full bg-brand-green/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-green">
            Visual Experience
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
            ACADEMY <span className="text-brand-green">GALLERY</span>
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base font-medium leading-relaxed text-brand-gray">
            Witness our training intensity, youth triumphs, graduation milestones, and elite facilities through our curated visual gallery.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 border cursor-none ${
                activeCategory === category
                  ? 'bg-brand-green text-brand-dark border-brand-green shadow-[0_0_15px_rgba(16,185,129,0.2)] scale-105'
                  : 'bg-brand-navy-light/40 text-brand-gray border-white/5 hover:border-brand-green/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Gallery Grid */}
        <motion.div 
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-brand-navy cursor-none aspect-[4/3] interactive-card"
              >
                {/* Image */}
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent opacity-80 transition-opacity duration-300" />

                {/* Hover Maximize Button */}
                <div className="absolute top-4 right-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button
                    onClick={() => openLightbox(item.src)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark/80 text-white border border-white/10 hover:bg-brand-green hover:text-brand-dark transition-colors duration-200 cursor-none"
                  >
                    <Maximize2 size={15} />
                  </button>
                </div>

                {/* Bottom details card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-brand-green font-bold bg-brand-navy-light/80 px-2 py-0.5 rounded border border-white/5">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-base font-black uppercase text-white group-hover:text-brand-green transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-medium text-brand-gray leading-relaxed max-w-xs opacity-0 h-0 overflow-hidden group-hover:h-auto group-hover:opacity-100 transition-all duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Gallery bottom call out */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Image className="mx-auto text-brand-gray mb-4" size={40} />
            <p className="font-sans text-brand-gray text-sm">No photos found in this category.</p>
          </div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-dark/95 backdrop-blur-md p-4 cursor-none"
            >
              {/* Top Controls */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between z-[10000]">
                <div className="text-left">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-green">HAILSTAN GALLERY</span>
                  <span className="block font-mono text-[9px] text-white/50">{lightboxIndex + 1} / {galleryItems.length}</span>
                </div>
                <button
                  onClick={closeLightbox}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-brand-orange hover:text-white transition-all duration-200 cursor-none"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Main Image container */}
              <div className="relative max-h-[70vh] max-w-[90vw] flex items-center justify-center z-[10000]">
                <motion.img
                  key={lightboxIndex}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  src={galleryItems[lightboxIndex].src}
                  alt={galleryItems[lightboxIndex].title}
                  className="max-h-[70vh] max-w-[90vw] object-contain rounded-2xl border border-white/5 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                  referrerPolicy="no-referrer"
                />

                {/* Left/Right controls */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy/80 text-white border border-white/10 hover:bg-brand-green hover:text-brand-dark transition-all duration-200 cursor-none"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy/80 text-white border border-white/10 hover:bg-brand-green hover:text-brand-dark transition-all duration-200 cursor-none"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Lightbox Details bottom */}
              <div 
                className="mt-6 text-center max-w-xl z-[10000]"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-green font-bold bg-brand-navy-light px-2 py-0.5 rounded border border-white/5">
                  {galleryItems[lightboxIndex].category}
                </span>
                <h3 className="mt-3 font-display text-lg sm:text-xl font-black uppercase text-white tracking-wider">
                  {galleryItems[lightboxIndex].title}
                </h3>
                <p className="mt-2 font-sans text-xs sm:text-sm text-brand-gray leading-relaxed">
                  {galleryItems[lightboxIndex].description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const slideDelay = 5000; // Auto-slide delay (5 seconds)

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        ),
      slideDelay
    );

    return () => {
      resetTimeout();
    };
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="relative overflow-hidden bg-brand-dark py-24 lg:py-32">
      {/* Background radial overlay */}
      <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-green">
            Client Success
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
            TESTIMONIALS
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative rounded-3xl glass-panel p-8 sm:p-16 border border-white/5 shadow-2xl overflow-hidden min-h-[380px] flex flex-col justify-between">
          
          {/* Big Quote background Icon */}
          <div className="absolute right-10 top-10 opacity-5 text-white pointer-events-none">
            <Quote size={140} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="flex flex-col justify-between h-full"
            >
              <div>
                {/* Star rating */}
                <div className="flex items-center space-x-1 mb-8 text-brand-orange">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Quote Quote */}
                <p className="font-sans text-lg sm:text-2xl font-semibold italic leading-relaxed text-white">
                  "{testimonials[currentIndex].quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-10 flex items-center space-x-4 border-t border-white/5 pt-8">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  className="h-14 w-14 rounded-full object-cover border-2 border-brand-green/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-display text-base font-black uppercase text-white tracking-wider">
                    {testimonials[currentIndex].name}
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand-green mt-0.5 block font-bold">
                    {testimonials[currentIndex].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator & Controls */}
          <div className="mt-10 flex items-center justify-between border-t border-white/5 pt-6 sm:mt-6">
            
            {/* Nav Arrows */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrev}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy-light/60 hover:bg-brand-green text-white hover:text-brand-dark border border-white/10 transition-all duration-200 cursor-none"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy-light/60 hover:bg-brand-green text-white hover:text-brand-dark border border-white/10 transition-all duration-200 cursor-none"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Dots indicators */}
            <div className="flex items-center space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-none ${
                    currentIndex === idx 
                      ? 'w-8 bg-brand-green shadow-[0_0_10px_rgba(16,185,129,0.3)]' 
                      : 'w-2.5 bg-white/20'
                  }`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

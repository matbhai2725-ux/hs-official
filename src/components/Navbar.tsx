import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll position triggers sticky styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Framer scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Training', href: '#training' },
    { name: 'Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Coaches', href: '#coaches' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      id="main-navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-dark/80 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_10px_30px_rgba(3,7,18,0.3)]' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Replica of Uploaded "HS SPORTS" Logo */}
          <div 
            role="button"
            onClick={() => scrollToSection('#home')}
            className="flex items-center space-x-3 group interactive-card"
          >
            {/* Logo Box */}
            <div className="relative flex items-center border border-white py-1 px-2 font-display select-none">
              {/* HS block */}
              <span className="bg-white text-brand-dark font-black px-1.5 py-0.5 text-xs sm:text-sm tracking-wider mr-1">
                HS
              </span>
              {/* SPORTS block */}
              <span className="text-white font-bold text-xs sm:text-sm tracking-widest pl-1">
                SPORTS
              </span>
              {/* Corner tech accents */}
              <div className="absolute -top-[2px] -left-[2px] w-1 h-1 bg-brand-green"></div>
              <div className="absolute -bottom-[2px] -right-[2px] w-1 h-1 bg-brand-orange"></div>
            </div>
            {/* Title text */}
            <div className="hidden sm:flex flex-col">
              <span className="font-display text-sm font-black tracking-widest text-white leading-none">HAILSTAN</span>
              <span className="font-mono text-[8px] text-brand-green tracking-wider uppercase">Sports Management</span>
            </div>
          </div>

          {/* Desktop Nav links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="relative px-3 py-2 font-display text-xs font-semibold uppercase tracking-widest text-brand-gray hover:text-white transition-colors duration-200"
              >
                {link.name}
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-green scale-x-0 transition-transform duration-300 origin-center hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Action button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => scrollToSection('#contact')}
              className="group relative flex items-center space-x-2 overflow-hidden rounded-full bg-brand-green px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-brand-dark transition-all duration-300 hover:bg-brand-green-hover hover:scale-105 neon-glow-green"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Join Academy
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              {/* Slide overlay */}
              <div className="absolute inset-0 z-0 -translate-x-full bg-brand-orange transition-transform duration-300 group-hover:translate-x-0" />
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-brand-gray hover:text-white hover:bg-brand-navy-light focus:outline-none transition-colors duration-200"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-brand-navy border-t border-white/5"
        >
          <div className="space-y-1 px-4 pt-2 pb-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left px-4 py-3 font-display text-sm font-semibold uppercase tracking-widest text-brand-gray hover:text-white hover:bg-brand-navy-light rounded-lg transition-all duration-200"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 px-4">
              <button
                onClick={() => scrollToSection('#contact')}
                className="flex w-full items-center justify-center space-x-2 rounded-full bg-brand-green px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-green-hover"
              >
                <span>Join Academy</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Scroll Progress Indicator Line */}
      <motion.div
        id="scroll-progress-bar"
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-brand-green via-brand-white to-brand-orange origin-left"
        style={{ scaleX }}
      />
    </motion.header>
  );
}

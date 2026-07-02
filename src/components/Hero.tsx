import { motion } from 'motion/react';
import { ArrowDown, Flame, Trophy, Play } from 'lucide-react';

export default function Hero() {
  const heroImage = '/src/assets/images/hailstan_hero_1782988451059.jpg';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 80, damping: 15 } 
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-brand-dark"
    >
      {/* Background Image with Parallax & Dark Sports Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Hailstan Football Pitch Training" 
          className="h-full w-full object-cover object-center scale-105 select-none"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Multi-layered Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/50 to-brand-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-brand-dark/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.08),transparent_60%)]" />
      </div>

      {/* Grid Lines for Soccer Turf Feeling */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-4 gap-4 px-4">
          <div className="h-full border-x border-white/20"></div>
          <div className="h-full border-r border-white/20"></div>
          <div className="h-full border-r border-white/20"></div>
          <div></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Sub-header Badge */}
          <motion.div 
            variants={itemVariants}
            className="mb-6 flex items-center space-x-2 rounded-full border border-brand-green/30 bg-brand-navy/80 px-4 py-1.5 backdrop-blur-md"
          >
            <Flame size={14} className="animate-pulse text-brand-orange" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-green">
              Elite Football Academy & Sports Management
            </span>
          </motion.div>

          {/* Slogan / Main Heading */}
          <motion.h1 
            variants={itemVariants}
            className="font-display text-4xl font-black uppercase tracking-tight text-white sm:text-6xl md:text-8xl lg:text-9xl"
          >
            <span className="block text-white leading-none">Train. Compete.</span>
            <span className="block bg-gradient-to-r from-brand-green via-brand-white to-brand-orange bg-clip-text text-transparent leading-none drop-shadow-md">
              Achieve Greatness.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="mt-6 max-w-2xl font-sans text-sm font-medium leading-relaxed text-brand-gray sm:text-base md:text-lg"
          >
            Established in 2018 in Chanakyapuri, HailStan Sports has emerged as Delhi's premier sports management and soccer development academy. We offer professional UEFA-licensed coaching, athletic development, corporate championships, and official scouting showcases.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="mt-10 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6"
          >
            {/* Join Now */}
            <button
              onClick={() => scrollToSection('#contact')}
              className="group relative flex w-52 items-center justify-center space-x-3 overflow-hidden rounded-full bg-brand-green px-8 py-4 font-display text-xs font-black uppercase tracking-widest text-brand-dark transition-all duration-300 hover:bg-brand-green-hover hover:scale-105 neon-glow-green cursor-none"
            >
              <span className="relative z-10">Join Academy</span>
              <Trophy size={16} className="relative z-10 transition-transform duration-300 group-hover:rotate-12" />
              {/* Ripple animation container */}
              <span className="absolute inset-0 z-0 -translate-x-full bg-brand-orange transition-transform duration-300 ease-out group-hover:translate-x-0" />
            </button>

            {/* Contact Us */}
            <button
              onClick={() => scrollToSection('#about')}
              className="group flex w-52 items-center justify-center space-x-3 rounded-full border-2 border-white/20 bg-brand-navy/60 px-8 py-3.5 font-display text-xs font-black uppercase tracking-widest text-white backdrop-blur-sm transition-all duration-300 hover:border-brand-orange hover:bg-brand-navy hover:text-brand-orange hover:scale-105 cursor-none"
            >
              <span>Explore More</span>
              <Play size={14} className="fill-current text-white group-hover:text-brand-orange transition-colors duration-300" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Slogan Accents */}
      <div className="absolute right-8 bottom-24 hidden flex-col items-end font-mono text-[10px] tracking-widest text-white/20 md:flex">
        <span>DELHI, IN</span>
        <span>28.5926° N, 77.1824° E</span>
      </div>

      <div className="absolute left-8 bottom-24 hidden flex-col items-start font-mono text-[10px] tracking-widest text-white/20 md:flex">
        <span>ESTD. CHANAKYAPURI 2018</span>
        <span>DELHI CHAMPIONS</span>
      </div>

      {/* Scroll Down Indicator */}
      <div 
        role="button"
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 cursor-none"
      >
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex flex-col items-center space-y-1 opacity-65 hover:opacity-100 transition-opacity duration-300"
        >
          <span className="font-mono text-[9px] uppercase tracking-widest text-brand-gray">Scroll to Explore</span>
          <ArrowDown size={14} className="text-brand-green" />
        </motion.div>
      </div>
    </section>
  );
}

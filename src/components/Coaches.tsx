import { motion } from 'motion/react';
import { coaches } from '../data';
import { Award, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

export default function Coaches() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 60, damping: 15 } 
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="coaches" className="relative overflow-hidden bg-brand-navy py-24 lg:py-32">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 h-[400px] w-[400px] rounded-full bg-brand-green/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-green">
            Technical Leadership
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
            ELITE <span className="text-brand-green">COACHES</span>
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base font-medium leading-relaxed text-brand-gray">
            Train with elite, certified technical instructors who have operated at national, state, and international competitive levels.
          </p>
        </div>

        {/* Coaches Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {coaches.map((coach) => {
            const { id, name, role, specialty, experience, license, image, bio } = coach;
            return (
              <motion.div
                key={id}
                variants={cardVariants}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl glass-panel p-5 border border-white/5 hover:border-brand-green/20 transition-all duration-300 interactive-card"
              >
                {/* Photo frame with smooth scaling and custom label */}
                <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-brand-navy-light">
                  <img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* License label badge */}
                  <div className="absolute top-4 left-4 rounded-lg bg-brand-dark/90 border border-white/10 px-3 py-1 text-center backdrop-blur shadow">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-brand-green font-bold">
                      {license.split('&')[0]} {/* Primary license */}
                    </span>
                  </div>
                  
                  {/* Subtle Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent opacity-80" />
                  
                  {/* Overlay Experience tag */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                    <span className="font-mono text-[9px] tracking-widest text-brand-gray uppercase">EXPERIENCE</span>
                    <span className="font-display text-xs font-bold text-white bg-brand-orange px-2.5 py-0.5 rounded">
                      {experience}
                    </span>
                  </div>
                </div>

                {/* Info and Content details */}
                <div className="mt-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-brand-green font-bold">
                      {role}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase text-white group-hover:text-brand-green transition-colors duration-200">
                      {name}
                    </h3>
                    
                    {/* Specialty row */}
                    <div className="mt-4 flex items-center space-x-2 text-xs text-brand-gray">
                      <Award size={14} className="text-brand-orange" />
                      <span className="font-medium font-sans">Specialty: {specialty}</span>
                    </div>

                    {/* Bio biography */}
                    <p className="mt-4 font-sans text-xs font-medium leading-relaxed text-brand-gray border-t border-white/5 pt-4">
                      {bio}
                    </p>
                  </div>

                  <button
                    onClick={scrollToContact}
                    className="mt-8 group/btn flex items-center justify-between w-full rounded-2xl bg-brand-navy-light hover:bg-brand-green border border-white/5 px-4 py-3 font-display text-[10px] font-bold uppercase tracking-widest text-white hover:text-brand-dark transition-all duration-300 cursor-none"
                  >
                    <span className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-brand-green group-hover/btn:text-brand-dark" />
                      Consult Coaching Plan
                    </span>
                    <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>

                {/* Accent glow line */}
                <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-brand-green to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

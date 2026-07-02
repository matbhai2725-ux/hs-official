import { motion } from 'motion/react';
import { events } from '../data';
import { Calendar, MapPin, Trophy, Users, ArrowRight, Bell } from 'lucide-react';

export default function Events() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', stiffness: 80, damping: 15 } 
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="events" className="relative overflow-hidden bg-brand-navy py-24 lg:py-32">
      {/* Background radial elements */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-orange/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand-green/3 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-green">
              Competitive Fixtures
            </span>
            <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
              TOURNAMENTS <span className="text-brand-orange">& EVENTS</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">
            We operate Delhi's most competitive seasonal youth leagues and corporate cups. View our live fixture board and register your team below.
          </p>
        </div>

        {/* Fixtures Match Center Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col gap-6"
        >
          {events.map((event) => {
            const { id, title, date, location, status, category, prizePool, teamsCount } = event;
            return (
              <motion.div
                key={id}
                variants={itemVariants}
                className="group relative rounded-2xl glass-panel p-6 border border-white/5 hover:border-brand-green/20 hover:bg-brand-navy/85 transition-all duration-300 flex flex-col lg:flex-row lg:items-center justify-between gap-6 interactive-card"
              >
                {/* Event Status & Category Column */}
                <div className="flex items-center space-x-4 lg:w-1/4">
                  <span className={`inline-flex rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-wider font-bold ${
                    status === 'Upcoming' 
                      ? 'bg-brand-green text-brand-dark shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-pulse' 
                      : status === 'Active'
                      ? 'bg-brand-orange text-white'
                      : 'bg-white/10 text-brand-gray'
                  }`}>
                    {status}
                  </span>
                  <span className="font-mono text-xs tracking-wider text-brand-gray uppercase">
                    {category}
                  </span>
                </div>

                {/* Event Title & Date */}
                <div className="lg:w-2/5 flex flex-col">
                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-white group-hover:text-brand-green transition-colors duration-200">
                    {title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-y-1 gap-x-4">
                    <div className="flex items-center space-x-1.5 text-xs text-brand-gray">
                      <Calendar size={13} className="text-brand-green" />
                      <span>{date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-xs text-brand-gray">
                      <MapPin size={13} className="text-brand-orange" />
                      <span>{location}</span>
                    </div>
                  </div>
                </div>

                {/* Prize Pool or Team limits */}
                <div className="flex items-center space-x-6 lg:w-1/5">
                  {prizePool && (
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] uppercase tracking-widest text-brand-gray">PRIZE POOL</span>
                      <span className="font-display text-xs sm:text-sm font-black text-brand-orange mt-0.5 flex items-center gap-1">
                        <Trophy size={12} />
                        {prizePool}
                      </span>
                    </div>
                  )}
                  {teamsCount && (
                    <div className="flex flex-col">
                      <span className="font-mono text-[8px] uppercase tracking-widest text-brand-gray">CAPACITY</span>
                      <span className="font-display text-xs sm:text-sm font-black text-white mt-0.5 flex items-center gap-1">
                        <Users size={12} className="text-brand-green" />
                        {teamsCount} Teams
                      </span>
                    </div>
                  )}
                </div>

                {/* CTA Action button */}
                <div className="lg:w-1/6 flex justify-end">
                  {status === 'Upcoming' ? (
                    <button
                      onClick={scrollToContact}
                      className="group/btn relative flex items-center space-x-2 overflow-hidden rounded-full bg-brand-green hover:bg-brand-green-hover px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-brand-dark transition-all duration-300 hover:scale-105 cursor-none"
                    >
                      <span className="relative z-10">Register Team</span>
                      <ArrowRight size={14} className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1 text-brand-dark" />
                    </button>
                  ) : (
                    <button
                      onClick={scrollToContact}
                      className="group/btn flex items-center space-x-2 rounded-full border border-white/10 bg-brand-navy-light/40 hover:bg-brand-navy-light px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-brand-gray hover:text-white transition-all duration-300 cursor-none"
                    >
                      <Bell size={13} />
                      <span>Notify Match Info</span>
                    </button>
                  )}
                </div>

                {/* Left vertical status glow border */}
                <div className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-md ${
                  status === 'Upcoming' ? 'bg-brand-green' : 'bg-white/10'
                }`} />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { programs } from '../data';
import { Trophy, Users, Target, Zap, Calendar, Activity, ArrowRight } from 'lucide-react';

const iconMap: Record<string, any> = {
  Dribbling: Zap,
  Users: Users,
  Zap: Target,
  Trophy: Trophy,
  Calendar: Calendar,
  Activity: Activity
};

export default function Programs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 70, damping: 15 } 
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="relative overflow-hidden bg-brand-navy py-24 lg:py-32">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 bg-mesh-gradient opacity-40" />

      {/* Grid structure overlay */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-dark to-transparent z-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Development Pathways
            </span>
            <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
              WORLD-CLASS <span className="text-brand-green">PROGRAMS</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">
            From technical foundations for juniors to explosive tactical preparations for advanced athletes, HailStan programs are designed for supreme football execution.
          </p>
        </div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {programs.map((program) => {
            const { id, title, description, duration, ageGroup, iconName, intensity } = program;
            const IconComponent = iconMap[iconName] || Zap;

            return (
              <motion.div
                key={id}
                variants={cardVariants}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl glass-panel p-8 border border-white/5 glass-panel-hover interactive-card"
              >
                {/* Background light pulse */}
                <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-brand-green/10 blur-2xl group-hover:bg-brand-green/20 transition-all duration-300" />

                <div>
                  {/* Top Line: Icon and Intensity tag */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-navy-light text-brand-green border border-white/5 transition-colors duration-300 group-hover:bg-brand-green group-hover:text-brand-dark">
                      <IconComponent size={22} strokeWidth={1.5} />
                    </div>
                    <span className={`rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-wider ${
                      intensity === 'Elite' 
                        ? 'bg-brand-orange/15 text-brand-orange border border-brand-orange/30' 
                        : intensity === 'Advanced'
                        ? 'bg-brand-green/15 text-brand-green border border-brand-green/30'
                        : 'bg-white/10 text-white border border-white/20'
                    }`}>
                      {intensity}
                    </span>
                  </div>

                  {/* Program Title */}
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white group-hover:text-brand-green transition-colors duration-200">
                    {title}
                  </h3>

                  {/* Program Description */}
                  <p className="mt-4 font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">
                    {description}
                  </p>
                </div>

                {/* Technical Meta Footer info */}
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-mono text-[8px] uppercase tracking-widest text-brand-gray">AGE CATEGORY</span>
                    <span className="font-display text-xs font-black text-white mt-0.5">{ageGroup}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[8px] uppercase tracking-widest text-brand-gray">DURATION</span>
                    <span className="font-display text-xs font-black text-white mt-0.5">{duration}</span>
                  </div>
                  <button 
                    onClick={scrollToContact}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy-light border border-white/10 text-brand-gray group-hover:bg-brand-green group-hover:text-brand-dark transition-all duration-300"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                  </button>
                </div>

                {/* Bottom line glow decoration */}
                <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-brand-green via-transparent to-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Global Programs Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-brand-navy-light via-brand-navy to-brand-navy-light p-8 md:p-12 border border-white/5 flex flex-col md:flex-row items-center justify-between relative overflow-hidden"
        >
          <div className="absolute right-0 bottom-0 opacity-10 font-display text-9xl font-black uppercase text-white/5 leading-none select-none select-none tracking-tighter pointer-events-none translate-y-6">
            EST. 2018
          </div>
          <div className="mb-6 md:mb-0 max-w-xl">
            <h4 className="font-display text-xl font-bold uppercase text-white tracking-wider">Custom Team Packages & Corporate Management</h4>
            <p className="mt-2 font-sans text-xs sm:text-sm font-medium text-brand-gray">
              We structure custom league programs, private school coaching curriculums, corporate leagues, and complete sports infrastructure consulting for partners across Delhi.
            </p>
          </div>
          <button
            onClick={scrollToContact}
            className="group flex items-center space-x-2 rounded-full bg-brand-orange hover:bg-brand-orange-hover px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 hover:scale-105 neon-glow-orange cursor-none shrink-0"
          >
            <span>Partner With Us</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

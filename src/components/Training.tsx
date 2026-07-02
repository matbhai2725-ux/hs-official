import { motion } from 'motion/react';
import { Target, Zap, Shield, Eye, Flame, ArrowRight } from 'lucide-react';

export default function Training() {
  const personalImage = '/src/assets/images/hailstan_personal_session_1782988507018.jpg';
  const drillImage = '/src/assets/images/hailstan_training_drill_1782988485362.jpg';

  const pillars = [
    {
      title: 'Ball Mastery',
      desc: 'Maximising technical touch counts. We focus on close-quarter control, variable passing weights, and weak-foot dominance drills.',
      Icon: Zap,
    },
    {
      title: 'Tactical Geometry',
      desc: 'Understanding game space, progressive passing lanes, transition shape structures, and aggressive defensive pressing blocks.',
      Icon: Target,
    },
    {
      title: 'Athletic Conditioning',
      desc: 'Plyometrics for vertical jump, high-intensity anaerobic conditioning, multi-directional acceleration, and joint stabilization.',
      Icon: Shield,
    },
    {
      title: 'Cognitive Reaction',
      desc: 'Drills designed to increase field awareness, improve scanning frequencies, and speed up situational decision-making.',
      Icon: Eye,
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="training" className="relative overflow-hidden bg-brand-dark py-24 lg:py-32">
      <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-green/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-green">
            Our Elite Methodology
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
            COACHED TO <span className="text-brand-orange">WIN</span>
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base font-medium leading-relaxed text-brand-gray">
            Our training methodologies fuse European technical principles with high-performance sports science. We construct structured, high-intensity curriculums that translate directly to elite match performance.
          </p>
        </div>

        {/* Side-by-Side: Personal Sessions vs Team Training */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start mb-24">
          
          {/* Pathway 1: Personal Session */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative flex flex-col rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 interactive-card"
          >
            {/* Image Box */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl bg-brand-navy">
              <img 
                src={personalImage} 
                alt="Personal 1-on-1 Session" 
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-lg bg-brand-orange/90 px-3 py-1 font-mono text-[9px] uppercase tracking-widest font-black text-white">
                1-on-1 SPECIALIZATION
              </div>
            </div>

            <h3 className="mt-6 font-display text-2xl font-black uppercase tracking-wide text-white group-hover:text-brand-orange transition-colors duration-200">
              Personal Coaching & Mentorship
            </h3>
            
            <p className="mt-3 font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">
              Tailored training programs created to eliminate specific technical weaknesses. We isolate biomechanics, correct body positioning when receiving the ball, and develop specialized shooting or defending parameters. Features complete performance analytics and progress logging.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-brand-gray">Video Review Included</span>
              <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-brand-gray">Custom Meal Plans</span>
              <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-brand-gray">Weekly Stat Logs</span>
            </div>

            <button
              onClick={scrollToContact}
              className="mt-8 group flex items-center justify-center space-x-2 rounded-full border border-brand-orange/40 bg-brand-orange/10 hover:bg-brand-orange px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white group-hover:text-white transition-all duration-300 hover:scale-105 cursor-none"
            >
              <span>Book Personal Session</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Pathway 2: Team Circuit */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative flex flex-col rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 interactive-card"
          >
            {/* Image Box */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl bg-brand-navy">
              <img 
                src={drillImage} 
                alt="Academy Team Drills" 
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-lg bg-brand-green/90 px-3 py-1 font-mono text-[9px] uppercase tracking-widest font-black text-brand-dark">
                SQUAD TEAM WORKOUTS
              </div>
            </div>

            <h3 className="mt-6 font-display text-2xl font-black uppercase tracking-wide text-white group-hover:text-brand-green transition-colors duration-200">
              Elite Squad Academy Sessions
            </h3>
            
            <p className="mt-3 font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">
              High-intensity team training environments replicating professional club sessions. Focuses heavily on tactical spacing, positional triangles, defensive transitions, and competitive match scenarios. Designed to build synergy, communication, and team-oriented mental toughness.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-brand-gray">Match Simulation</span>
              <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-brand-gray">Local Tournaments</span>
              <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-brand-gray">Scouting Showcases</span>
            </div>

            <button
              onClick={scrollToContact}
              className="mt-8 group flex items-center justify-center space-x-2 rounded-full border border-brand-green/40 bg-brand-green/10 hover:bg-brand-green px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white group-hover:text-brand-dark transition-all duration-300 hover:scale-105 cursor-none"
            >
              <span>Enroll In Academy</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-white group-hover:text-brand-dark" />
            </button>
          </motion.div>

        </div>

        {/* Pillars Grid */}
        <div className="mt-20">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h4 className="font-display text-2xl font-black uppercase text-white tracking-wider">The Four Pillars of Athlete Success</h4>
            <div className="mt-2 h-1 w-20 bg-brand-green mx-auto"></div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, idx) => {
              const { title, desc, Icon } = pillar;
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-panel rounded-2xl p-6 border border-white/5 relative group hover:border-brand-green/15 transition-all duration-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy-light text-brand-orange border border-white/5 mb-6 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <h5 className="font-display text-lg font-bold uppercase tracking-wide text-white">{title}</h5>
                  <p className="mt-3 font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">{desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

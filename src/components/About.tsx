import { motion } from 'motion/react';
import { Target, Trophy, Award, Users } from 'lucide-react';

export default function About() {
  const teamImage = '/src/assets/images/hailstan_youth_team_1782988469278.jpg';

  const stats = [
    { label: 'Athletes Trained', value: '1,500+', Icon: Users, color: 'text-brand-green' },
    { label: 'Elite Championships', value: '35+', Icon: Trophy, color: 'text-brand-orange' },
    { label: 'Pro Trial Selections', value: '42', Icon: Award, color: 'text-brand-green' },
    { label: 'Years of Dedication', value: '8+', Icon: Target, color: 'text-brand-orange' },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-brand-dark py-24 lg:py-32">
      {/* Background radial elements */}
      <div className="absolute top-1/4 left-0 h-96 w-96 rounded-full bg-brand-green/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-brand-orange/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          
          {/* Left Column - Headline & Story (recreating Image 4 details) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-green">
                Our Genesis & Expansion
              </span>
              
              {/* Slogan */}
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-tight text-white sm:text-5xl md:text-6xl">
                FROM{' '}
                <span className="inline-block bg-brand-navy-light border border-white/10 px-3 py-1 rounded text-white font-mono text-3xl sm:text-4xl md:text-5xl uppercase tracking-widest">
                  Chanakyapuri
                </span>{' '}
                <span className="block text-brand-orange">TO DELHI</span>
              </h2>

              <p className="mt-8 font-sans text-sm sm:text-base font-medium leading-relaxed text-brand-gray">
                Established in 2018 in Chanakyapuri, HailStan Sports has emerged as a premier sports entity in Delhi. With deep expertise in football coaching, athletic management, and youth development, our multi-year commitment has propelled us citywide, setting new benchmarks in athletic training and community sports ecosystem.
              </p>

              <p className="mt-4 font-sans text-sm sm:text-base font-medium leading-relaxed text-brand-gray">
                We believe in bridging grassroots coaching with elite professional setups. By delivering a rigorous training regimen and managing highly structured tournaments, we foster physical, tactical, and psychological growth, empowering players to achieve elite trials both nationally and internationally.
              </p>

              {/* Stats Grid */}
              <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((stat, idx) => {
                  const { label, value, Icon, color } = stat;
                  return (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="glass-panel rounded-2xl p-4 border border-white/5 relative group hover:border-brand-green/20 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Icon className={`${color}`} size={18} />
                      </div>
                      <span className="block font-display text-2xl sm:text-3xl font-black text-white">{value}</span>
                      <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-brand-gray">{label}</span>
                    </motion.div>
                  );
                })}
              </div>

            </motion.div>
          </div>

          {/* Right Column - Magnifying Circular Team Frame (inspired by Image 4) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, type: 'spring' }}
              className="relative h-80 w-80 sm:h-[450px] sm:w-[450px] flex items-center justify-center"
            >
              {/* Outer decorative glowing soccer-pattern rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-brand-green/20 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-brand-orange/10 animate-[spin_18s_linear_infinite_reverse]" />
              
              {/* Layered Accent Graphics representing the green swoops in Image 4 */}
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-brand-green opacity-20 blur-2xl" />
              <div className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-brand-orange opacity-15 blur-2xl" />

              {/* Main Circular Container */}
              <div className="relative h-[92%] w-[92%] overflow-hidden rounded-full border-4 border-brand-navy bg-brand-navy shadow-[0_20px_50px_rgba(16,185,129,0.15)] interactive-card">
                <img
                  src={teamImage}
                  alt="Hailstan Championship Team Celebration"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Text inside circular display */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent" />
                <div className="absolute bottom-10 inset-x-0 text-center px-4">
                  <span className="font-mono text-[10px] tracking-widest text-brand-green font-bold">HAILSTAN SPORTS ACADEMY</span>
                  <p className="font-display text-lg font-extrabold uppercase text-white tracking-wider mt-1">Delhi Cup Champions</p>
                </div>
              </div>

              {/* Mini tech badge */}
              <div className="absolute -right-2 top-[15%] rounded-lg border border-brand-green/30 bg-brand-dark/95 px-3 py-2 text-center backdrop-blur shadow-lg">
                <span className="block font-display text-xs font-black tracking-widest text-brand-green">EST. 2018</span>
                <span className="font-mono text-[8px] uppercase tracking-wider text-brand-gray">Delhi, IN</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

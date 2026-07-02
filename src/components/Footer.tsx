import { Trophy } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScroll = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="relative overflow-hidden bg-brand-dark border-t border-white/5 py-16">
      
      {/* Absolute outline decoration */}
      <div className="absolute right-0 bottom-0 translate-y-12 translate-x-12 opacity-5 font-display text-[15rem] font-black text-stroke select-none pointer-events-none uppercase">
        HAILSTAN
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Col 1: Brand & Logo */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* HS SPORTS Box Logo */}
              <div 
                role="button"
                onClick={() => handleScroll('#home')}
                className="flex items-center space-x-3 cursor-none select-none"
              >
                <div className="relative flex items-center border border-white py-1 px-2 font-display">
                  <span className="bg-white text-brand-dark font-black px-1.5 py-0.5 text-xs sm:text-sm tracking-wider mr-1">
                    HS
                  </span>
                  <span className="text-white font-bold text-xs sm:text-sm tracking-widest pl-1">
                    SPORTS
                  </span>
                  <div className="absolute -top-[2px] -left-[2px] w-1 h-1 bg-brand-green"></div>
                  <div className="absolute -bottom-[2px] -right-[2px] w-1 h-1 bg-brand-orange"></div>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-sm font-black tracking-widest text-white leading-none">HAILSTAN</span>
                  <span className="font-mono text-[8px] text-brand-green tracking-wider uppercase">Sports Management</span>
                </div>
              </div>

              <p className="mt-6 max-w-sm font-sans text-xs sm:text-sm font-medium leading-relaxed text-brand-gray">
                HailStan Sports is Delhi's premium soccer development and athletic management academy. Empowering athletes with professional UEFA coaching curricula and world-class sports management infrastructures.
              </p>
            </div>

            <div className="mt-8 flex items-center space-x-2 text-xs text-brand-gray">
              <Trophy size={14} className="text-brand-green" />
              <span>Chanakyapuri, New Delhi • Established 2018</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-black uppercase tracking-widest text-white border-b border-white/5 pb-3">
              Academy Sections
            </h4>
            <ul className="mt-4 space-y-2.5">
              {[
                { name: 'Home', id: '#home' },
                { name: 'About Us', id: '#about' },
                { name: 'Our Programs', id: '#programs' },
                { name: 'Training Methods', id: '#training' },
                { name: 'Fixtures & Events', id: '#events' },
                { name: 'Photo Gallery', id: '#gallery' },
                { name: 'Elite Coaches', id: '#coaches' },
                { name: 'Join / Admissions', id: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleScroll(link.id)}
                    className="font-display text-xs font-semibold uppercase tracking-wider text-brand-gray hover:text-brand-green transition-colors cursor-none"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal & Admin */}
          <div className="lg:col-span-4">
            <h4 className="font-display text-xs font-black uppercase tracking-widest text-white border-b border-white/5 pb-3">
              Admissions Desk
            </h4>
            <p className="mt-4 font-sans text-xs font-medium text-brand-gray leading-relaxed">
              Have specific scouting trials, corporate cup bookings, or stadium infrastructure inquiries? Contact our admin department directly.
            </p>
            
            <div className="mt-6 p-4 rounded-2xl bg-brand-navy border border-white/5 space-y-2 font-mono text-[10px] tracking-wider text-white">
              <p>TEL: +91 98100 24680</p>
              <p>EMAIL: admissions@hailstansports.com</p>
              <p>HOURS: 06:00 AM - 07:30 PM (IST)</p>
            </div>
          </div>

        </div>

        {/* Lower section */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4 font-mono text-[9px] tracking-widest text-brand-gray">
          <p>© {currentYear} HAILSTAN SPORTS MANAGEMENT. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-white transition-colors cursor-none">TERMS OF ATHLETE CODE</span>
            <span className="hover:text-white transition-colors cursor-none">PRIVACY CHARTER</span>
            <span className="hover:text-white transition-colors cursor-none">UEFA COACH DIRECTIVE</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

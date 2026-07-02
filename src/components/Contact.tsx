import { useState, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram, Facebook, Youtube, Flame } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Football Coaching',
    age: 'U14',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const programsList = [
    'Football Coaching',
    'Youth Development',
    'Professional Training',
    'Tournament Management',
    'Sports Events',
    'Fitness & Conditioning'
  ];

  const agesList = ['U10', 'U14', 'U18', 'U21', 'Senior/Corporate'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate elite submission handling
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        program: 'Football Coaching',
        age: 'U14',
        message: ''
      });
    }, 1500);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-brand-navy py-24 lg:py-32">
      <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-brand-green/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-brand-orange/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-orange">
            Get In Touch
          </span>
          <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-6xl">
            JOIN THE <span className="text-brand-green">ACADEMY</span>
          </h2>
          <p className="mt-4 font-sans text-sm sm:text-base font-medium leading-relaxed text-brand-gray">
            Take the first step toward athletic dominance. Fill out our registration form or contact our Delhi office today.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
          
          {/* Left Column - Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl glass-panel p-8 sm:p-12 border border-white/5 shadow-2xl overflow-hidden h-full">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Name input */}
                      <div className="flex flex-col">
                        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-gray mb-1.5">Athlete Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full rounded-xl bg-brand-navy border border-white/10 px-4 py-3.5 text-sm font-medium text-white placeholder-white/20 focus:border-brand-green focus:outline-none transition-colors duration-200 cursor-none"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col">
                        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-gray mb-1.5">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="yourname@gmail.com"
                          className="w-full rounded-xl bg-brand-navy border border-white/10 px-4 py-3.5 text-sm font-medium text-white placeholder-white/20 focus:border-brand-green focus:outline-none transition-colors duration-200 cursor-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-3">
                      {/* Phone input */}
                      <div className="flex flex-col sm:col-span-1">
                        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-gray mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98..."
                          className="w-full rounded-xl bg-brand-navy border border-white/10 px-4 py-3.5 text-sm font-medium text-white placeholder-white/20 focus:border-brand-green focus:outline-none transition-colors duration-200 cursor-none"
                        />
                      </div>

                      {/* Program Select */}
                      <div className="flex flex-col sm:col-span-1">
                        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-gray mb-1.5">Choose Program</label>
                        <select
                          name="program"
                          value={formData.program}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-brand-navy border border-white/10 px-4 py-3.5 text-sm font-medium text-white focus:border-brand-green focus:outline-none transition-colors duration-200 cursor-none"
                        >
                          {programsList.map((prog) => (
                            <option key={prog} value={prog} className="bg-brand-navy text-white">
                              {prog}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Age Select */}
                      <div className="flex flex-col sm:col-span-1">
                        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-gray mb-1.5">Age Category</label>
                        <select
                          name="age"
                          value={formData.age}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-brand-navy border border-white/10 px-4 py-3.5 text-sm font-medium text-white focus:border-brand-green focus:outline-none transition-colors duration-200 cursor-none"
                        >
                          {agesList.map((age) => (
                            <option key={age} value={age} className="bg-brand-navy text-white">
                              {age}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col">
                      <label className="font-mono text-[9px] uppercase tracking-widest text-brand-gray mb-1.5">Message / Inquiry Details</label>
                      <textarea
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your player, previous clubs, experience, or what tournament inquiries you have..."
                        className="w-full rounded-xl bg-brand-navy border border-white/10 px-4 py-3.5 text-sm font-medium text-white placeholder-white/20 focus:border-brand-green focus:outline-none transition-colors duration-200 resize-none cursor-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative flex w-full items-center justify-center space-x-3 overflow-hidden rounded-xl bg-brand-green px-6 py-4 font-display text-xs font-black uppercase tracking-widest text-brand-dark transition-all duration-300 hover:bg-brand-green-hover hover:scale-[1.02] neon-glow-green cursor-none"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? 'Registering...' : 'Submit Registration'}
                        <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                      {/* Swipe overlay */}
                      <div className="absolute inset-0 z-0 -translate-x-full bg-brand-orange transition-transform duration-300 group-hover:translate-x-0" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center h-full py-12"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/10 text-brand-green border border-brand-green/30 mb-6 animate-bounce-slow">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="font-display text-2xl font-black uppercase text-white tracking-wider">Registration Received!</h3>
                    <p className="mt-4 max-w-md font-sans text-xs sm:text-sm text-brand-gray leading-relaxed">
                      Thank you for contacting HailStan Sports Management. Our technical administration team will review your athlete details and get in touch via email or phone within 24 hours to schedule academy evaluation trials.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-8 rounded-full border border-white/15 bg-brand-navy-light/50 px-6 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-white hover:bg-brand-navy-light transition-all cursor-none"
                    >
                      Register Another Athlete
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Right Column - Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Direct Contacts Info */}
            <div className="glass-panel rounded-3xl p-8 border border-white/5 relative overflow-hidden flex-grow flex flex-col justify-center">
              <span className="font-mono text-[9px] uppercase tracking-widest text-brand-green font-black mb-4 block">Official Headquarter</span>
              <h3 className="font-display text-2xl font-black uppercase text-white tracking-wider mb-6">Chanakyapuri, Delhi</h3>
              
              <div className="space-y-5">
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light text-brand-green border border-white/5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-widest text-brand-gray">ACADEMY TURF</span>
                    <p className="font-sans text-xs sm:text-sm font-semibold text-white mt-0.5">Chanakyapuri Sports Grounds, Chanakyapuri, New Delhi, Delhi 110021</p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light text-brand-orange border border-white/5">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-widest text-brand-gray">CALL ADMISSIONS</span>
                    <p className="font-sans text-xs sm:text-sm font-semibold text-white mt-0.5">+91 98100 24680 / +91 11 4356 8900</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light text-brand-green border border-white/5">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-widest text-brand-gray">EMAIL US</span>
                    <p className="font-sans text-xs sm:text-sm font-semibold text-white mt-0.5">admissions@hailstansports.com</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy-light text-brand-orange border border-white/5">
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-widest text-brand-gray">TRAINING HOURS</span>
                    <p className="font-sans text-xs sm:text-sm font-semibold text-white mt-0.5">Mon - Sat: 06:00 AM - 09:30 AM & 04:00 PM - 07:30 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels Widget */}
            <div className="glass-panel rounded-3xl p-6 border border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Flame className="text-brand-orange animate-pulse" size={20} />
                <span className="font-display text-sm font-black uppercase tracking-wider text-white">Join Our Club Channel</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy-light hover:bg-brand-orange text-brand-gray hover:text-white border border-white/5 transition-all duration-300 cursor-none"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy-light hover:bg-brand-green text-brand-gray hover:text-brand-dark border border-white/5 transition-all duration-300 cursor-none"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy-light hover:bg-brand-orange text-brand-gray hover:text-white border border-white/5 transition-all duration-300 cursor-none"
                >
                  <Youtube size={16} />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

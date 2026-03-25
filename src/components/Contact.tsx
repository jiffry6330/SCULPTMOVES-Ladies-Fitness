import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-pink/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-10 rounded-3xl border border-white/10 relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-pink/10 rounded-full blur-3xl"></div>
            
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2 uppercase tracking-tight">
              Start Your <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-brand-light/60 font-light mb-8">
              Book your free trial or consultation today.
            </p>

            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-light/80 mb-2 uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-brand-graphite/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-brand-light/30 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 focus:border-transparent transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-light/80 mb-2 uppercase tracking-wider">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full bg-brand-graphite/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-brand-light/30 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 focus:border-transparent transition-all"
                    placeholder="(512) 555-0123"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-light/80 mb-2 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-brand-graphite/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-brand-light/30 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 focus:border-transparent transition-all"
                  placeholder="jane@example.com"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="program" className="block text-sm font-medium text-brand-light/80 mb-2 uppercase tracking-wider">Program</label>
                  <select
                    id="program"
                    className="w-full bg-brand-graphite/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/50 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="">Select a program</option>
                    <option value="personal">Personal Training</option>
                    <option value="group">Small Group Workouts</option>
                    <option value="elite">Elite Membership</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-brand-light/80 mb-2 uppercase tracking-wider">Preferred Time</label>
                  <select
                    id="time"
                    className="w-full bg-brand-graphite/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-pink/50 focus:border-transparent transition-all appearance-none"
                  >
                    <option value="">Select a time</option>
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="goal" className="block text-sm font-medium text-brand-light/80 mb-2 uppercase tracking-wider">Fitness Goal</label>
                <textarea
                  id="goal"
                  rows={3}
                  className="w-full bg-brand-graphite/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-brand-light/30 focus:outline-none focus:ring-2 focus:ring-brand-pink/50 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us what you want to achieve..."
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-brand-pink text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-brand-coral transition-all glow-effect flex items-center justify-center group"
              >
                Book Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div className="mb-12">
              <h3 className="text-2xl font-heading font-bold text-white mb-8 uppercase tracking-wide">
                Visit Our Studio
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-graphite flex items-center justify-center flex-shrink-0 border border-white/5">
                    <MapPin className="w-5 h-5 text-brand-pink" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-1">Location</h4>
                    <p className="text-brand-light/70 font-light leading-relaxed">
                      1514 #101 N U.S. Hwy 281<br />
                      Marble Falls, TX 78654<br />
                      United States
                    </p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-brand-pink text-sm uppercase tracking-wider font-semibold hover:text-white transition-colors">
                      Get Directions &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-graphite flex items-center justify-center flex-shrink-0 border border-white/5">
                    <Phone className="w-5 h-5 text-brand-pink" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-1">Phone</h4>
                    <p className="text-brand-light/70 font-light leading-relaxed">
                      +1 512-755-9117
                    </p>
                    <a href="tel:+15127559117" className="inline-block mt-2 text-brand-pink text-sm uppercase tracking-wider font-semibold hover:text-white transition-colors">
                      Call Now &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-brand-graphite rounded-3xl border border-white/10 overflow-hidden relative group">
              <div className="absolute inset-0 bg-brand-black/50 flex items-center justify-center z-10 group-hover:bg-brand-black/30 transition-colors duration-300">
                <MapPin className="w-8 h-8 text-brand-pink animate-bounce" />
              </div>
              {/* This would be an actual iframe in production */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map location" 
                className="w-full h-full object-cover opacity-30 grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

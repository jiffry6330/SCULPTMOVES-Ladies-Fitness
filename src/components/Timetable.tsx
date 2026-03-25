import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, Key, Lock } from 'lucide-react';

export default function Timetable() {
  return (
    <section id="timetable" className="py-24 bg-brand-charcoal relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-pink/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Flexible Access
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            Training <span className="text-gradient">Schedule</span> & Access
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-light/70 font-light leading-relaxed"
          >
            We operate on a private appointment basis to ensure you get the focused attention you deserve. Members enjoy flexible keycode access.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Private Appointments */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-10 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/10 rounded-bl-full -z-10 group-hover:bg-brand-pink/20 transition-colors duration-500"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-brand-graphite flex items-center justify-center mb-8 border border-white/5 shadow-lg">
              <Calendar className="w-8 h-8 text-brand-pink" />
            </div>
            
            <h3 className="text-2xl font-heading font-bold text-white mb-4 uppercase tracking-wide">
              Private Appointments
            </h3>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-brand-light/80 font-light">
                <Clock className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                <span>Morning & Evening slots available</span>
              </li>
              <li className="flex items-start gap-3 text-brand-light/80 font-light">
                <Lock className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                <span>Exclusive use of the studio during your session</span>
              </li>
            </ul>
            
            <a
              href="#contact"
              className="inline-flex items-center text-brand-pink font-semibold uppercase tracking-wider text-sm hover:text-white transition-colors"
            >
              Book Your Slot
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>

          {/* Member Access */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-10 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-coral/10 rounded-bl-full -z-10 group-hover:bg-brand-coral/20 transition-colors duration-500"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-brand-graphite flex items-center justify-center mb-8 border border-white/5 shadow-lg">
              <Key className="w-8 h-8 text-brand-coral" />
            </div>
            
            <h3 className="text-2xl font-heading font-bold text-white mb-4 uppercase tracking-wide">
              Member Keycode Access
            </h3>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-brand-light/80 font-light">
                <Clock className="w-5 h-5 text-brand-coral flex-shrink-0 mt-0.5" />
                <span>Train on your own schedule</span>
              </li>
              <li className="flex items-start gap-3 text-brand-light/80 font-light">
                <Lock className="w-5 h-5 text-brand-coral flex-shrink-0 mt-0.5" />
                <span>Secure, private entry for active members only</span>
              </li>
            </ul>
            
            <a
              href="#pricing"
              className="inline-flex items-center text-brand-coral font-semibold uppercase tracking-wider text-sm hover:text-white transition-colors"
            >
              View Memberships
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

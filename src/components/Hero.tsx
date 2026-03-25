import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Calendar, Key, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 bg-brand-black">
        <img
          src="https://i.ibb.co/ksy0Kd0L/495377722-1238200028307442-6103676161806233019-n.jpg"
          alt="Women training in a premium fitness studio"
          className="w-full h-full object-cover object-[30%_10%]"
          referrerPolicy="no-referrer"
        />
        {/* Pink tint overlays to shift blue colors to brand pink */}
        <div className="absolute inset-0 bg-brand-pink mix-blend-hue opacity-90"></div>
        <div className="absolute inset-0 bg-brand-pink mix-blend-color opacity-30"></div>
        
        {/* Dark gradients for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-pink/20 border border-brand-pink/50 text-brand-pink text-sm font-semibold tracking-widest uppercase mb-6">
              Elite Women's Fitness in Marble Falls, TX
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6 drop-shadow-lg">
              Empowering Women <span className="text-brand-pink">Through Strength,</span> Confidence & Results
            </h1>
            <p className="text-lg md:text-xl text-brand-light/90 mb-10 max-w-2xl leading-relaxed font-light">
              Private personal training and small group structured workouts for women in Marble Falls, Texas — proudly serving the Texas Hill Country since 2005.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white uppercase tracking-wider bg-brand-pink rounded-full hover:bg-brand-coral transition-all glow-effect group"
              >
                Book Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#programs"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white uppercase tracking-wider bg-transparent border-2 border-white/20 rounded-full hover:bg-white/10 transition-all"
              >
                Explore Programs
              </a>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-8"
          >
            {[
              { icon: Users, text: "Women-Only Studio" },
              { icon: ShieldCheck, text: "Established 2005" },
              { icon: Calendar, text: "Private Appointments" },
              { icon: Key, text: "Anytime Keycode Access" },
            ].map((badge, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-charcoal flex items-center justify-center border border-white/5">
                  <badge.icon className="w-5 h-5 text-brand-pink" />
                </div>
                <span className="text-sm font-medium text-brand-light/80 leading-tight">
                  {badge.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

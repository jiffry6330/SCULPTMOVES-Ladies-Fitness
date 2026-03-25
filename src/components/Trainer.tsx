import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart, Star } from 'lucide-react';

export default function Trainer() {
  return (
    <section id="trainer" className="py-24 bg-brand-charcoal relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-pink/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group">
              <img
                src="https://i.ibb.co/SXvdL3S5/508829596-1268808631913248-7522974554638748749-n.jpg"
                alt="Lead Trainer at SculptMoves"
                className="w-full h-full object-cover object-[center_20%] grayscale group-hover:grayscale-0 contrast-110 group-hover:contrast-100 brightness-90 group-hover:brightness-100 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Theme color matching overlay */}
              <div className="absolute inset-0 bg-brand-pink mix-blend-multiply opacity-20 transition-opacity duration-700 group-hover:opacity-0 pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent pointer-events-none"></div>
              
              <div className="absolute bottom-8 left-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-pink/20 backdrop-blur-md border border-brand-pink/50 text-white font-semibold text-sm tracking-wider uppercase">
                  <Award className="w-4 h-4 text-brand-pink" />
                  Est. 2005
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-pink/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-coral/20 rounded-full blur-2xl"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-brand-pink font-semibold tracking-widest uppercase text-sm mb-4 block">
              Meet the Coach
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8 uppercase tracking-tight">
              Behind <span className="text-gradient">SCULPTMOVES</span>
            </h2>
            
            <div className="space-y-6 text-brand-light/80 font-light leading-relaxed text-lg">
              <p>
                For over 15 years, I've been dedicated to helping women in Marble Falls and the Texas Hill Country discover their strength, build confidence, and transform their lives through structured fitness.
              </p>
              <p>
                SCULPTMOVES was born out of a desire to create a safe, welcoming, and empowering space exclusively for women. A place where you aren't just a number, but part of a supportive community focused on real, lasting results.
              </p>
              <p>
                Whether you're stepping into a gym for the first time or looking to take your training to the next level, my goal is to guide you, challenge you, and celebrate every victory with you.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-graphite flex items-center justify-center flex-shrink-0 border border-white/5">
                  <Heart className="w-5 h-5 text-brand-pink" />
                </div>
                <div>
                  <h4 className="text-white font-bold font-heading uppercase tracking-wide mb-1">Women-Focused</h4>
                  <p className="text-sm text-brand-light/60 font-light">Tailored specifically for the female body.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-graphite flex items-center justify-center flex-shrink-0 border border-white/5">
                  <Star className="w-5 h-5 text-brand-pink" />
                </div>
                <div>
                  <h4 className="text-white font-bold font-heading uppercase tracking-wide mb-1">Results-Driven</h4>
                  <p className="text-sm text-brand-light/60 font-light">Proven methods for lasting transformation.</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Signature_of_John_Hancock.svg/1200px-Signature_of_John_Hancock.svg.png" 
                alt="Signature" 
                className="h-16 opacity-50 invert"
                referrerPolicy="no-referrer"
              />
              <p className="text-brand-light/50 text-sm mt-2 uppercase tracking-widest font-semibold">Founder & Head Coach</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

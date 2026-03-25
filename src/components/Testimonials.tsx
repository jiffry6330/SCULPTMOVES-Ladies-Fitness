import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Member since 2022',
    text: 'The supportive coaching here is unmatched. I finally found a comfortable, women-only environment where I can focus on my goals without feeling intimidated.',
  },
  {
    name: 'Jessica T.',
    role: 'Member since 2023',
    text: 'The structured workouts have completely transformed my body and my confidence. The personalized attention makes all the difference in my progress.',
  },
  {
    name: 'Emily R.',
    role: 'Member since 2021',
    text: 'I love the small group sessions! It feels like a sisterhood. We push each other, celebrate wins, and the trainers are incredibly knowledgeable.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-brand-charcoal relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-pink/20 to-transparent"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-pink/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Real Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            What Our <span className="text-gradient">Members</span> Love
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-brand-pink/10" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand-pink fill-brand-pink" />
                ))}
              </div>
              
              <p className="text-brand-light/80 font-light leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-graphite flex items-center justify-center text-brand-pink font-bold text-lg border border-white/10">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold font-heading uppercase tracking-wide text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-brand-light/50 text-xs font-light tracking-wider uppercase">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-brand-light/40 text-sm italic font-light">
            * Testimonials are representative of member experiences. Individual results may vary.
          </p>
        </div>
      </div>
    </section>
  );
}

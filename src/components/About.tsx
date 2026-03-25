import React from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Zap, Shield, Users, Key } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Personal Training',
    description: 'Customized 1-on-1 coaching designed specifically for your body and goals.',
  },
  {
    icon: Users,
    title: 'Small Group Workouts',
    description: 'Structured, supportive group sessions that keep you accountable and motivated.',
  },
  {
    icon: Shield,
    title: 'Private Coaching',
    description: 'A safe, comfortable, women-only environment where you can focus on you.',
  },
  {
    icon: Key,
    title: 'Keycode Access Anytime',
    description: 'Flexible access for members to train on their own schedule.',
  },
  {
    icon: Zap,
    title: 'Elite Membership',
    description: 'Premium access to all programs, nutrition guidance, and priority booking.',
  },
  {
    icon: Heart,
    title: 'Supportive Community',
    description: 'Join a sisterhood of strong women empowering each other to succeed.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-charcoal relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-pink/20 to-transparent"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-pink/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            The SculptMoves Difference
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            Why Women Choose <span className="text-gradient">SCULPTMOVES</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-light/70 font-light leading-relaxed"
          >
            We are more than just a gym. We are a private, women-only boutique fitness studio dedicated to helping you build strength, confidence, and consistency in a supportive environment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-graphite flex items-center justify-center mb-6 group-hover:bg-brand-pink transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-brand-pink group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-3 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-brand-light/60 leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

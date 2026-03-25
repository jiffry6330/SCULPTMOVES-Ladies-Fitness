import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Activity, Flame, Users, CalendarHeart, ShieldCheck } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Personal Training',
    description: '1-on-1 coaching tailored to your unique body, goals, and fitness level. Get the focused attention you deserve.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    icon: Users,
    title: 'Small Group Workouts',
    description: 'Structured, high-energy sessions with a small group of supportive women. Build strength and community together.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop',
  },
  {
    icon: Flame,
    title: 'Ladies Strength Training',
    description: 'Learn proper form and technique to lift weights safely, build lean muscle, and boost your metabolism.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
  },
  {
    icon: Activity,
    title: 'Weight Loss & Toning',
    description: 'Comprehensive programs combining effective workouts with nutritional guidance for lasting results.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    icon: CalendarHeart,
    title: 'Private Appointments',
    description: 'Schedule your sessions when it works for you. Enjoy the privacy of a boutique studio without the crowds.',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop',
  },
  {
    icon: ShieldCheck,
    title: 'Beginner-Friendly Coaching',
    description: 'New to fitness? We specialize in helping beginners build a strong foundation and confidence in the gym.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            Programs Designed for <span className="text-gradient">Real Women</span>, Real Goals
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-brand-charcoal border border-white/5 transition-all duration-300 hover:border-brand-pink/30 hover:shadow-[0_0_30px_rgba(255,105,180,0.1)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-in-out"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="w-12 h-12 rounded-full bg-brand-pink/10 flex items-center justify-center mb-6 border border-brand-pink/20 group-hover:bg-brand-pink transition-colors duration-300">
                  <program.icon className="w-6 h-6 text-brand-pink group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-3 tracking-wide">
                  {program.title}
                </h3>
                <p className="text-brand-light/80 font-light leading-relaxed mb-8 flex-grow">
                  {program.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center text-brand-pink font-semibold uppercase tracking-wider text-sm hover:text-white transition-colors mt-auto"
                >
                  Book Your Spot
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

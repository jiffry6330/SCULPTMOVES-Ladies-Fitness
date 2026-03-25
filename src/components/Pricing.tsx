import React from 'react';
import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for beginners looking to start their fitness journey.',
    features: [
      'Introductory consultation',
      'Beginner guidance & assessment',
      'Trial training session',
      'Access to basic equipment',
    ],
    highlighted: false,
    cta: 'Book Free Trial',
  },
  {
    name: 'Small Group Membership',
    description: 'Join our supportive community for structured, high-energy workouts.',
    features: [
      'Structured group sessions',
      'Accountability support',
      'Recurring access',
      'Keycode entry during open hours',
      'Nutrition guidelines',
    ],
    highlighted: true,
    cta: 'Join Now',
  },
  {
    name: 'Elite Private Coaching',
    description: 'The ultimate personalized experience for maximum results.',
    features: [
      'Private appointments',
      'Personalized training program',
      'Premium 1-on-1 support',
      'Flexible access scheduling',
      'Customized nutrition plan',
      'Priority booking',
    ],
    highlighted: false,
    cta: 'Join Now',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-brand-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-pink/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-pink font-semibold tracking-widest uppercase text-sm mb-4 block"
          >
            Invest in Yourself
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            Membership <span className="text-gradient">Plans</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-light/70 font-light leading-relaxed"
          >
            Choose the path that fits your goals. Flexible plans available. Contact us for personalized membership options.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-brand-charcoal to-brand-graphite border border-brand-pink/50 shadow-2xl shadow-brand-pink/10 transform md:-translate-y-4'
                  : 'bg-brand-charcoal border border-white/5'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-brand-pink text-white text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full flex items-center gap-1 shadow-lg shadow-brand-pink/30">
                    <Star className="w-3 h-3" /> Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-heading font-bold text-white mb-3 tracking-wide uppercase">
                  {plan.name}
                </h3>
                <p className="text-brand-light/60 font-light leading-relaxed text-sm">
                  {plan.description}
                </p>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-brand-pink/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-brand-pink" />
                      </div>
                      <span className="text-brand-light/80 font-light text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full py-4 rounded-full font-bold text-sm uppercase tracking-wider text-center transition-all ${
                  plan.highlighted
                    ? 'bg-brand-pink text-white hover:bg-brand-coral glow-effect'
                    : 'bg-transparent border border-white/20 text-white hover:bg-white/10'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

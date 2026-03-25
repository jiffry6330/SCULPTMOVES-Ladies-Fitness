import React from 'react';
import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-pink/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="inline-block mb-6">
              <span className="text-2xl font-heading font-bold tracking-wider text-white">
                SCULPT<span className="text-brand-pink">MOVES</span>
              </span>
            </a>
            <p className="text-brand-light/60 font-light leading-relaxed mb-8 text-sm">
              Empowering women through structured, supportive, private, and results-driven fitness in a welcoming boutique studio environment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-graphite flex items-center justify-center text-brand-light/60 hover:text-brand-pink hover:bg-white/5 transition-all border border-white/5">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-graphite flex items-center justify-center text-brand-light/60 hover:text-brand-pink hover:bg-white/5 transition-all border border-white/5">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-graphite flex items-center justify-center text-brand-light/60 hover:text-brand-pink hover:bg-white/5 transition-all border border-white/5">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-heading uppercase tracking-widest mb-6 text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Programs', 'Trainer', 'Pricing', 'Gallery'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-brand-light/60 hover:text-brand-pink transition-colors font-light text-sm uppercase tracking-wider">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold font-heading uppercase tracking-widest mb-6 text-sm">Services</h4>
            <ul className="space-y-4">
              {['Personal Training', 'Small Group Workouts', 'Ladies Strength Training', 'Weight Loss Programs', 'Elite Membership'].map((service) => (
                <li key={service}>
                  <a href="#programs" className="text-brand-light/60 hover:text-brand-pink transition-colors font-light text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold font-heading uppercase tracking-widest mb-6 text-sm">Contact Us</h4>
            <ul className="space-y-4 text-brand-light/60 font-light text-sm">
              <li>
                1514 #101 N U.S. Hwy 281<br />
                Marble Falls, TX 78654
              </li>
              <li>
                <a href="tel:+15127559117" className="hover:text-brand-pink transition-colors">
                  +1 512-755-9117
                </a>
              </li>
              <li>
                Open by Private Appointment<br />
                Keycode Access for Members
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-light/40 text-sm font-light">
            &copy; {currentYear} SCULPTMOVES Ladies Fitness. All rights reserved.
          </p>
          <p className="text-brand-pink/60 text-sm font-semibold tracking-widest uppercase">
            Serving Women Since 2005
          </p>
        </div>
      </div>
    </footer>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Trainer from './components/Trainer';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Timetable from './components/Timetable';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-brand-black min-h-screen text-brand-light font-sans selection:bg-brand-pink selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Trainer />
        <Pricing />
        <Testimonials />
        <Gallery />
        <Timetable />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

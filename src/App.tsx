/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Methodology from './components/Methodology';
import Evolution from './components/Evolution';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Methodology />
        <Evolution />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}


import { Terminal } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <header className="bg-slate-900/70 backdrop-blur-md sticky top-0 z-50 border-b border-slate-700/50">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4 w-full">
        <div className="flex items-center gap-3">
          <Terminal className="text-primary-container w-6 h-6" />
          <span className="text-xl font-bold tracking-widest text-primary-container font-display uppercase">
            ARCHITECT_V1.0
          </span>
        </div>
        
        <nav className="hidden md:flex gap-8 items-center">
          {['Projects', 'About', 'Stack'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-on-surface-variant font-medium hover:text-primary-container transition-colors duration-300 font-display tracking-tighter uppercase text-sm"
            >
              {item}
            </a>
          ))}
        </nav>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="#"
          className="px-4 py-2 border border-slate-700 text-primary-container font-display text-xs tracking-widest hover:bg-primary-container/10 transition-all"
        >
          RESUME.PDF
        </motion.a>
      </div>
    </header>
  );
}

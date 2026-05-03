import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center py-24 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-4"
      >
        <div className="status-pulse" />
        <span className="font-display font-semibold text-xs tracking-widest text-primary uppercase">
          Hello
        </span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-5xl md:text-7xl text-white font-bold mb-6 max-w-4xl tracking-tighter leading-[1.1]"
      >
        Dinitha Thewmika
      </motion.h1>

      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-display text-2xl md:text-4xl text-primary-fixed-dim mb-8"
      >
        Undergraduate Software Engineer | Full-Stack Developer
      </motion.h2>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl mb-12 leading-relaxed"
      >
        Designing scalable and user-centered systems through the lens of architectural rigor and clean code principles. Specialized in building robust enterprise solutions.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-wrap gap-6"
      >
        <button className="px-8 py-4 bg-primary-container text-on-primary-container font-display font-semibold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,229,255,0.2)]">
          Initiate Contact
        </button>
        <button className="px-8 py-4 border border-outline-variant text-on-surface font-display font-semibold uppercase tracking-widest hover:bg-surface-variant active:scale-95 transition-all">
          View Repository
        </button>
      </motion.div>

      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[120px] -z-10 rounded-full" />
    </section>
  );
}

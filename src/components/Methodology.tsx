import { Compass } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  { id: '01', label: 'ANALYSIS' },
  { id: '02', label: 'DESIGN' },
  { id: '03', label: 'IMPLEMENT' },
  { id: '04', label: 'TESTING' },
  { id: '05', label: 'IMPROVE' }
];

export default function Methodology() {
  return (
    <section className="py-24 glass-card p-8 md:p-16 relative overflow-hidden">
      <Compass className="absolute top-0 right-0 m-8 text-[120px] text-primary/10 w-32 h-32 md:w-48 md:h-48" />
      
      <div className="relative z-10 max-w-3xl">
        <span className="font-display text-primary text-xs uppercase tracking-[0.3em] mb-4 block">
        
        </span>
        <h2 className="font-display text-3xl md:text-4xl text-white mb-8 uppercase font-bold">
          The Structured Practice
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
          {steps.map((step) => (
            <div 
              key={step.id}
              className="flex flex-col items-center text-center p-4 border border-slate-700/50 bg-surface-container-lowest/50"
            >
              <span className="text-primary font-bold mb-2 font-display">{step.id}</span>
              <span className="text-[10px] font-display font-semibold text-white tracking-widest uppercase">
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <p className="text-on-surface-variant font-sans text-lg leading-relaxed">
          Adhering to a rigid engineering lifecycle ensures that every line of code serves a purpose and every architectural decision is documented and justifiable. 
        </p>
      </div>
    </section>
  );
}

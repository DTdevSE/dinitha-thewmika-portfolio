import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-5 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="aspect-square glass-card overflow-hidden"
        >
          <img 
            className="w-full h-full object-cover grayscale contrast-125 opacity-80 mix-blend-screen" 
            alt="Dinitha Thewmika"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAElU9J9qMrqIA3w7O8O0r6l4_4EkkbViqgfxr2N1qotrHZnx9RKdSUW8A4Pa4inMKSIGeQfkQXjIMN1BYhfyGUoTS3Stx-J1SJ1daR_0Dfh-wHNibjzRprTjLO76RGfwdGbNrUf9oqGnrGt9qpbu14jAt3OnCW46ak7uNAGtm3pRIs4im6AQBbBClvoE0YYXSFc1gaAihN6dfSPoXGqg_s2vBWBs-8RPraxmo0ZtaA1yPtKajYMZXwRkjMD7J7vURiGzwpY49IqQKr" 
          />
        </motion.div>
        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 -z-10 blur-[80px]" />
      </div>

      <div className="md:col-span-7">
        <span className="font-display text-primary text-xs uppercase tracking-[0.3em] mb-4 block">
          
        </span>
        <h3 className="font-display text-3xl md:text-4xl text-white font-bold mb-8 uppercase">
          Architectural Excellence
        </h3>
        <div className="space-y-6 text-on-surface-variant font-sans text-lg">
          <p>
            Software engineering undergraduate with a deep focus on the structural integrity of complex systems. Hands-on experience across the entire SDLC, from requirement elicitation to deployment.
          </p>
          <p>
            Expertise in <span className="text-primary font-mono semibold">Java ecosystems</span>, enterprise-grade system architecture, and modern full-stack paradigms. Driven by the philosophy that code should not only function but exhibit mathematical elegance and long-term scalability.
          </p>
          <div className="pt-4 border-l-2 border-primary pl-6">
            <span className="block font-display text-white italic text-base">
              "Precision in design, rigor in execution."
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

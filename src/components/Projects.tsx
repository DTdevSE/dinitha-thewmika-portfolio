import { motion } from 'motion/react';

const projects = [
  {
    title: 'Travel Xpert',
    type: 'ONLINE_BOOKING',
    description: 'Comprehensive travel management system streamlining complex itinerary workflows and booking logic.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpC7LRmKSgYOt_IxNXLrXA_3hSL2h_tkCzovVt4PsnIkBLNOEgxN8YK0-1TOH41LaxFqX7Q4JXQVJ9ApKjIJS2T34gEXIzWXmZHssXi_dvCTYG3U9817pODaaBN6QreWPrvUfduZcDmtDXFX41Bv4PcK9hSDyWVIVdKGQjWEUjufeojP-NNUIC__Ocquj2dsV9h_2F8okp0L0t00HvwV5LSuOv2f9nFMSaRmmTMCqyO_94PDrNDYerFupT1rJIVFv5WaAef3uM0-vv',
    focus: ['State Management for high-concurrency booking', 'Payment Gateway Security Integration']
  },
  {
    title: 'Bookshop Billing',
    type: 'JSP_SERVLETS',
    description: 'Enterprise point-of-sale system built on robust Java EE architecture for inventory and revenue tracking.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUGLuaBRq3jcsEPfYE3Uufs3qBFT9HrkhkBtAFtxCQO9P8E7P7irekYPVQQlCYZcYs6BXl7BuzLm-4oLZhD9F88OYRESZgMX0wEychnaZiQiTo6SKcFOiyy96Gp0KgIsLGe94oTUZahcBfjiU9LsGU8vBFMmsICuXWh1JdfOGBK-XePpq_4SaRNKzkTZjqBifxJIDNqLX2Ofc6VcyJ_UkAccfLSjZ2gH0lARs18sRqqpIwGhDhHvteAXM3gLMxvZPb9qVunUpA1e15',
    focus: ['MVC Pattern compliance for separation of concerns', 'Real-time SQL inventory optimization']
  },
  {
    title: 'Cargo Dispatch',
    type: 'PDF_AUTOMATION',
    description: 'Automated logistics system generating dynamic dispatch notes with integrated barcode and inventory data.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoa7wRoyuzboTKdkhjGlp3We5qpWjTjGt7m6hWZQzUtQ9TR9r5_DSshLVD2XS7iFUG8TvkH5VP53jcl88kDIFIWf5AXViH9H-YIThcInGAeBAiNKwUpslTd4IhJHmOnOxhhQZ8SllphIWqoyBsypFxUd2tomlMZhMEGtPINN4n23HLa8nEhMYMbarlloKL73FgFI8gitxDJGhgIZJMCNYBcWln8nzCJM3t3awowvP-tuVaysR_TFtfThrKbhdWmhrFgZtfzl7d55ad',
    focus: ['Scalable report generation engines', 'Data mapping for varied logistics formats']
  },
  {
    title: 'AI Potato Plant Disease Detection',
    type: 'AI_INTEGRATION',
    description: 'Real-time facial analysis system utilizing ML models to detect and categorize user emotional states.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvBHwiCMyJ53VnglmTkeIbLIuYmA4g8GCki3eHyr5Ra4701A8lwC2-JZNwv0gFgUvRLOgsqjRjFSjlkpqo_I378iJxawWMcbTzhoYO6V5UW6hK2S-H_JAtW9prS8gdu6VHizPtJ2cCIsmhDgX-lk6cU_C_i1BjKRB9n07QSt4yJ-acab9xuaJc7Wwon94swQBQas584NXHLoCv5ZrE6LjCkgqN57u6a_lixfQxRhT2hUAc37oS0LsebfEe4UMfhyfkHK7AsgmSQJru',
    focus: ['Low-latency model inference pipelines', 'Contextual UI adjustment based on detection data']
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mb-12">
        <span className="font-display text-primary text-xs uppercase tracking-[0.3em] mb-4 block">
         
        </span>
        <h2 className="font-display text-4xl text-white font-bold uppercase">
          Active Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass-card flex flex-col group h-full"
          >
            <div className="h-48 overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-xl text-white font-bold uppercase tracking-tight">
                  {project.title}
                </h3>
                <span className="font-mono text-primary text-[10px] bg-primary/10 px-2 py-0.5 border border-primary/20">
                  {project.type}
                </span>
              </div>
              <p className="text-on-surface-variant mb-6 font-sans text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="mt-auto border-t border-slate-700/50 pt-4">
                <span className="font-display text-primary text-[10px] uppercase block mb-2 font-bold tracking-wider">
                  Engineering Focus
                </span>
                <ul className="text-[12px] text-slate-400 space-y-1 list-disc list-inside font-mono">
                  {project.focus.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

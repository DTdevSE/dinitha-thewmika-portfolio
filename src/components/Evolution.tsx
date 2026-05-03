import { Cloud, Database, BrainCircuit } from 'lucide-react';
import { motion } from 'motion/react';

const goals = [
  {
    title: 'Microservices Architecture',
    description: 'Transitioning monolithic systems into distributed, highly-available service meshes.',
    icon: <Cloud className="w-6 h-6 text-primary" />
  },
  {
    title: 'Enterprise SaaS Development',
    description: 'Engineering multi-tenant platforms designed for horizontal scalability.',
    icon: <Database className="w-6 h-6 text-primary" />
  },
  {
    title: 'AI-Augmented Systems',
    description: 'Embedding machine learning directly into the core logic of enterprise software.',
    icon: <BrainCircuit className="w-6 h-6 text-primary" />
  }
];

export default function Evolution() {
  return (
    <section className="py-24 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <span className="font-display text-primary text-xs uppercase tracking-[0.3em] mb-4 block">
          
        </span>
        <h2 className="font-display text-4xl text-white uppercase font-bold mb-8">
          System Evolution
        </h2>
      </div>

      <div className="space-y-4">
        {goals.map((goal, idx) => (
          <motion.div
            key={goal.title}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex items-start gap-4 p-5 border-l border-primary/30 bg-surface-container-low transition-colors hover:border-primary"
          >
            <div className="shrink-0 mt-1">{goal.icon}</div>
            <div>
              <h4 className="font-bold text-white font-display text-sm tracking-wide uppercase mb-1">
                {goal.title}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {goal.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

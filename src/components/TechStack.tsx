import { Code, Globe, Boxes, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

const categories = [
  {
    title: 'Languages',
    icon: <Code className="w-5 h-5 text-primary" />,
    skills: ['Java', 'JavaScript', 'SQL']
  },
  {
    title: 'Frontend',
    icon: <Globe className="w-5 h-5 text-primary" />,
    skills: ['HTML5', 'CSS3', 'Responsive']
  },
  {
    title: 'Methodology',
    icon: <Boxes className="w-5 h-5 text-primary" />,
    skills: ['MVC', 'OOP', 'UML']
  },
  {
    title: 'Tooling',
    icon: <Terminal className="w-5 h-5 text-primary" />,
    skills: ['Git', 'MySQL WB', 'draw.io']
  }
];

export default function TechStack() {
  return (
    <section id="stack" className="py-24">
      <div className="mb-12">
        <span className="font-display text-primary text-xs uppercase tracking-[0.3em] mb-4 block">
          
        </span>
        <h2 className="font-display text-4xl text-white font-bold uppercase">
          System Capabilities
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass-card p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              {cat.icon}
              <h4 className="font-display text-white text-sm font-semibold uppercase tracking-wider">
                {cat.title}
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-2 py-1 bg-surface-container-high border border-primary/20 text-primary text-[10px] font-bold uppercase"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

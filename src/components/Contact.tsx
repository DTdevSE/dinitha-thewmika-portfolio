import { Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section className="py-24 text-center max-w-2xl mx-auto">
      <h2 className="font-display text-4xl text-white uppercase mb-4 font-bold tracking-tight">
        Ready to Build?
      </h2>
      <p className="text-on-surface-variant mb-12 text-lg">
        Connect with the architect to discuss technical collaborations or system implementations.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <motion.a 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="mailto:dinithabc2001@gmail.com"
          className="flex items-center justify-center gap-3 px-10 py-5 bg-primary-container text-on-primary-container font-bold font-display tracking-widest uppercase hover:brightness-110 shadow-[0_0_30px_rgba(0,229,255,0.15)] transition-all"
        >
          <Mail className="w-5 h-5" />
          SEND_EMAIL
        </motion.a>
        
        <motion.a 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href="tel:+94 75 0924 874"
          className="flex items-center justify-center gap-3 px-10 py-5 border border-outline text-white font-bold font-display tracking-widest uppercase hover:bg-surface-variant transition-all"
        >
          <Phone className="w-5 h-5" />
          VOICE_CALL
        </motion.a>
      </div>
    </section>
  );
}

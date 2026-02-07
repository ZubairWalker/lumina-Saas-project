import React from 'react';
import GlowButton from './ui/GlowButton';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
        {/* Local Glow Effect */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[40rem] h-[40rem] bg-primary/20 blur-[128px] rounded-full opacity-40"></div>
        </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-8"
        >
          Ready to elevate your <br/>
          <span className="text-primary text-glow">digital experience?</span>
        </motion.h2>
        <motion.p 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Join thousands of developers and businesses building the future with Lumina today.
        </motion.p>
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
        >
            <GlowButton size="lg" className="px-12">Get Started Now</GlowButton>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
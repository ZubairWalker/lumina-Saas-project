import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Lumina transformed how we handle real-time data. The speed is simply unmatched in the industry.",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    quote: "The visual interface is stunning, but the underlying AI capability is what truly sets it apart.",
    author: "Marcus Ray",
    role: "Director of Product, Nexus",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    quote: "Implementation took minutes. We saw a 300% ROI within the first month of deployment.",
    author: "Elena Rodriguez",
    role: "VP Engineering, Scalar",
    image: "https://picsum.photos/100/100?random=3"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 border-y border-white/5 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Trusted by Innovators</h2>
          <p className="text-gray-400">Join thousands of forward-thinking companies.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-surface border border-white/5 p-8 rounded-2xl hover:border-primary/20 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={t.image} 
                  alt={t.author} 
                  className="w-12 h-12 rounded-full border border-white/10 grayscale hover:grayscale-0 transition-all"
                />
                <div>
                  <h4 className="text-white font-semibold">{t.author}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">"{t.quote}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
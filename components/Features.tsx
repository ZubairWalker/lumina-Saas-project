import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shield, Globe, BarChart3, Layers, Zap } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="w-6 h-6 text-primary" />,
    title: "Neural Processing",
    description: "Our core engine processes millions of data points per second with near-zero latency."
  },
  {
    icon: <Shield className="w-6 h-6 text-primary" />,
    title: "Military-Grade Security",
    description: "End-to-end encryption with quantum-resistant algorithms protecting your assets."
  },
  {
    icon: <Globe className="w-6 h-6 text-primary" />,
    title: "Global Edge Network",
    description: "Deploy instantly to 200+ regions worldwide with a single click."
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-primary" />,
    title: "Predictive Analytics",
    description: "AI that forecasts market trends before they happen, giving you the upper hand."
  },
  {
    icon: <Layers className="w-6 h-6 text-primary" />,
    title: "Seamless Integration",
    description: "Connects with your existing stack via our robust and well-documented API."
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Real-time Sync",
    description: "Changes propagate instantly across all devices and team members."
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 relative bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Engineered for <span className="text-primary">Excellence</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Everything you need to build, scale, and manage your digital empire.
            Meticulously crafted for performance and beauty.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
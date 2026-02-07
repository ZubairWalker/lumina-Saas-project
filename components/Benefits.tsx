import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Benefits: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Workflow Evolved</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience a platform that adapts to your needs, not the other way around.
          </p>
        </div>

        {/* Step 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-20"></div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-surface/50 aspect-video shadow-2xl">
                 {/* Abstract visual representation of dashboard */}
                 <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black p-8">
                    <div className="w-full h-full border border-dashed border-white/10 rounded-lg flex items-center justify-center">
                        <span className="text-gray-600 font-mono text-xs">INTERFACE_PREVIEW_01</span>
                    </div>
                 </div>
                 {/* Decorative elements */}
                 <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-red-500/50"></div>
                 <div className="absolute top-4 left-8 w-2 h-2 rounded-full bg-yellow-500/50"></div>
                 <div className="absolute top-4 left-12 w-2 h-2 rounded-full bg-green-500/50"></div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold border border-primary/50">1</span>
              <h3 className="text-2xl font-bold">Connect your data sources</h3>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">
              Integrate with over 500+ services instantly. Our intelligent adaptors normalize incoming data streams automatically.
            </p>
            <ul className="space-y-3">
               {[
                 'One-click API integration',
                 'Secure OAuth 2.0 implementation',
                 'Real-time webhook listeners'
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-3 text-gray-300">
                   <CheckCircle2 className="w-5 h-5 text-primary" /> {item}
                 </li>
               ))}
            </ul>
          </motion.div>
        </div>

        {/* Step 2 - Reversed */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/20 blur-3xl rounded-full opacity-20"></div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-surface/50 aspect-video shadow-2xl">
                 {/* Abstract visual representation of analytics */}
                  <div className="absolute inset-0 bg-gradient-to-bl from-gray-900 to-black p-8">
                    <div className="flex items-end justify-between h-full w-full gap-2 pb-4">
                        <div className="w-full bg-primary/20 h-[40%] rounded-t-sm"></div>
                        <div className="w-full bg-primary/30 h-[70%] rounded-t-sm"></div>
                        <div className="w-full bg-primary/50 h-[50%] rounded-t-sm"></div>
                        <div className="w-full bg-primary/80 h-[90%] rounded-t-sm shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary/20 text-secondary font-bold border border-secondary/50">2</span>
              <h3 className="text-2xl font-bold">Watch insights emerge</h3>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">
              Our neural engine identifies patterns invisible to the human eye, presenting actionable opportunities on your dashboard.
            </p>
            <ul className="space-y-3">
               {[
                 'Automated trend forecasting',
                 'Anomaly detection alerts',
                 'Customizable visual reports'
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-3 text-gray-300">
                   <CheckCircle2 className="w-5 h-5 text-secondary" /> {item}
                 </li>
               ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Benefits;
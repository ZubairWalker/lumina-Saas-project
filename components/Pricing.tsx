import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import GlowButton from './ui/GlowButton';

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for testing the waters.",
    features: ["Access to core platform", "Basic analytics", "Community support", "1 Project"],
    popular: false
  },
  {
    name: "Pro",
    price: "$49",
    description: "For scaling teams and businesses.",
    features: ["Everything in Starter", "Advanced AI Agents", "Priority 24/7 Support", "Unlimited Projects", "API Access"],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations.",
    features: ["Everything in Pro", "Dedicated Solution Architect", "Custom SLA", "On-premise deployment", "SSO & Audit Logs"],
    popular: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
          <p className="text-gray-400">No hidden fees. Cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border ${
                plan.popular 
                  ? 'bg-surface/80 border-primary/50 shadow-[0_0_30px_rgba(6,182,212,0.15)]' 
                  : 'bg-surface/40 border-white/5'
              } backdrop-blur-sm transition-all duration-300 hover:transform hover:-translate-y-2`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-primary text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-gray-500">/month</span>}
                </div>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <GlowButton 
                variant={plan.popular ? 'primary' : 'secondary'} 
                fullWidth
              >
                Choose {plan.name}
              </GlowButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
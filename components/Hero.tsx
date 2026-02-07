import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Zap, Activity, Users, Globe, Lock } from 'lucide-react';
import GlowButton from './ui/GlowButton';
import TiltCard from './ui/TiltCard';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
      
      {/* 3D Spline Background */}
      <div className="absolute inset-0 z-0">
        {/* Using a dark abstract scene as placeholder. Replace URL with your specific Spline export. */}
        {/* @ts-ignore */}
        <spline-viewer 
          url="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
          className="w-full h-full"
        />
        {/* Overlay to ensure text readability if the scene is too bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Content */}
          <div className="text-left pointer-events-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-8 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Lumina AI 2.0 is now live
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8"
            >
              Scale your vision with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-secondary text-glow">
                Living Intelligence
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl"
            >
              The first SaaS platform that evolves with your business. 
              Harness the power of autonomous AI agents to automate workflows, analyze data, and predict trends in real-time.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-4 mb-16"
            >
              <GlowButton size="lg" className="w-full sm:w-auto">
                Start Free Trial <ArrowRight className="w-5 h-5 ml-2" />
              </GlowButton>
              <GlowButton variant="secondary" size="lg" className="w-full sm:w-auto">
                <Play className="w-4 h-4 mr-2 fill-current" /> Watch Demo
              </GlowButton>
            </motion.div>

            {/* Stats / Social Proof - Left aligned */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="pt-8 border-t border-white/5 flex flex-wrap justify-start gap-8 md:gap-12 text-gray-500"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Instant Deployment</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">24/7 AI Support</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Card with 3D Interaction */}
          <div className="hidden lg:flex items-center justify-center min-h-[600px] w-full perspective-1000 pointer-events-auto">
            <TiltCard className="w-full max-w-lg aspect-[4/5]">
              {/* Card Content Layers */}
              <div className="relative w-full h-full p-6 flex flex-col justify-between">
                
                {/* Header Layer */}
                <div style={{ transform: "translateZ(20px)" }} className="flex justify-between items-center pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-white tracking-wide">Lumina <span className="text-primary">Live</span></span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-white/5 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-mono text-gray-300">SYSTEM OPTIMAL</span>
                  </div>
                </div>

                {/* Main Graph Layer */}
                <div style={{ transform: "translateZ(40px)" }} className="flex-1 flex flex-col justify-center py-8 relative group">
                  <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Mock Graph Bars */}
                  <div className="flex items-end justify-between h-48 gap-2 px-2">
                    {[35, 45, 30, 60, 75, 50, 65, 80, 70, 90, 85, 95].map((h, i) => (
                      <div key={i} className="relative w-full h-full flex items-end">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 1.5, delay: i * 0.05, ease: "easeOut" }}
                          className="w-full rounded-t-sm bg-gradient-to-t from-primary/10 to-primary/60 hover:to-primary transition-colors duration-300"
                        />
                        {/* Glow effect at top of bar */}
                        <motion.div 
                           initial={{ opacity: 0, bottom: 0 }}
                           animate={{ opacity: 1, bottom: `${h}%` }}
                           transition={{ duration: 1.5, delay: i * 0.05 }}
                           className="absolute left-0 right-0 h-1 bg-white/50 blur-[2px]"
                        />
                      </div>
                    ))}
                  </div>
                  
                  {/* Floating Data Point */}
                  <div 
                    style={{ transform: "translateZ(30px)" }}
                    className="absolute top-[20%] right-[15%] p-3 rounded-xl bg-surface/90 border border-primary/30 backdrop-blur-md shadow-xl"
                  >
                    <p className="text-xs text-gray-400 mb-1">Total Revenue</p>
                    <p className="text-xl font-bold text-white">$128,450.00</p>
                    <div className="flex items-center gap-1 text-green-400 text-xs mt-1">
                      <span className="font-bold">+24.5%</span>
                      <span>vs last week</span>
                    </div>
                  </div>
                </div>

                {/* Footer/Stats Layer */}
                <div style={{ transform: "translateZ(30px)" }} className="grid grid-cols-2 gap-4 mt-auto">
                   <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-blue-500/20">
                          <Users className="w-4 h-4 text-blue-400" />
                        </div>
                        <span className="text-sm text-gray-400">Active Agents</span>
                      </div>
                      <p className="text-2xl font-bold text-white">2,405</p>
                   </div>
                   <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-purple-500/20">
                          <Globe className="w-4 h-4 text-purple-400" />
                        </div>
                        <span className="text-sm text-gray-400">Global Nodes</span>
                      </div>
                      <p className="text-2xl font-bold text-white">142</p>
                   </div>
                </div>

                {/* Decoration Layer */}
                <div style={{ transform: "translateZ(10px)" }} className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5 rounded-full blur-3xl" />
                
                <div style={{ transform: "translateZ(60px)" }} className="absolute -top-4 -right-4 p-2 rounded-lg bg-surface border border-white/10 shadow-lg">
                   <Lock className="w-4 h-4 text-gray-400" />
                </div>

              </div>
            </TiltCard>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
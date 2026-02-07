import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse position relative to the center of the card
  // Range: -0.5 to 0.5
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth physics for the tilt movement
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  // Map mouse values to rotation degrees
  // Vertical mouse movement rotates around X axis
  // Horizontal mouse movement rotates around Y axis
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]); 
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  // Dynamic light sheen position
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    // Calculate percentage from center
    const xPct = (clientX / width) - 0.5;
    const yPct = (clientY / height) - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    // Reset to center on leave
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className={`relative ${className}`}
    >
      <div 
        style={{ transform: "translateZ(0px)" }}
        className="absolute inset-0 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden"
      >
        {/* Inner Glow Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50" />
      </div>

      {/* Dynamic Sheen/Reflection Layer */}
      <motion.div 
        style={{
          background: useTransform(
            [sheenX, sheenY],
            ([sx, sy]) => `radial-gradient(circle at ${sx} ${sy}, rgba(255,255,255,0.15) 0%, transparent 50%)`
          ),
          transform: "translateZ(1px)",
        }}
        className="absolute inset-0 rounded-2xl pointer-events-none z-50 mix-blend-overlay"
      />

      {/* Content Container - Preserves 3D Context */}
      <div className="relative h-full w-full rounded-2xl overflow-hidden" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

export default TiltCard;
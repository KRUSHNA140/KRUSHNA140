import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const LogoIntro: React.FC = () => {
  const [particles] = useState(() => 
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 10 + 10,
    }))
  );

  return (
    <motion.div 
      initial={{ scale: 1 }}
      animate={{ scale: 1.05 }}
      transition={{ duration: 4, ease: "linear" }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#1a1a2e_0%,#050505_70%)] opacity-40" />

      {/* Dust Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, x: `${p.x}%`, y: `${p.y}%` }}
          animate={{ 
            opacity: [0, 0.3, 0],
            y: [`${p.y}%`, `${p.y - 10}%`],
          }}
          transition={{ 
            duration: p.duration, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute rounded-full bg-white"
          style={{ width: p.size, height: p.size }}
        />
      ))}

      {/* Medical Cross Icon */}
      <div className="relative mb-8">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M50 20V80M20 50H80"
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              opacity: 1,
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              pathLength: { duration: 1.5, ease: "easeInOut" },
              opacity: { duration: 0.8 },
              scale: { 
                delay: 1.8, 
                duration: 0.6, 
                ease: "easeInOut" 
              }
            }}
            className="drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          />
        </svg>
      </div>

      {/* CuraFind Text */}
      <div className="relative overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
          className="text-5xl font-medium tracking-tight text-white relative z-10"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          CuraFind
        </motion.h1>
        
        {/* Light Sweep Effect */}
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ delay: 1.8, duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
        />
      </div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2.2, duration: 1.5 }}
        className="mt-4 text-sm font-light tracking-[0.3em] text-white uppercase"
      >
        Health Is Wealth
      </motion.p>

      {/* Subtle Glow Overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.1, 0.05] }}
        transition={{ delay: 1, duration: 4 }}
        className="absolute inset-0 pointer-events-none bg-white/5 blur-3xl rounded-full scale-50"
      />
    </motion.div>
  );
};

export default LogoIntro;

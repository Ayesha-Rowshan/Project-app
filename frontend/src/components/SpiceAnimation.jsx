import React from 'react';
import { motion } from 'framer-motion';

const SpiceAnimation = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0,
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{
            opacity: [0, 1, 0],
            y: -100,
            x: `+=${Math.random() * 200 - 100}`
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className={`absolute w-2 h-2 rounded-full blur-[1px] ${
            i % 3 === 0 ? 'bg-spice-saffron' : i % 3 === 1 ? 'bg-spice-red' : 'bg-spice-gold'
          }`}
        />
      ))}
    </div>
  );
};

export default SpiceAnimation;

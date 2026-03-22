"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface FadeInProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  className?: string;
  viewTrigger?: boolean;
}

const FadeIn = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.8,
  className = "",
  viewTrigger = true
}: FadeInProps) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      className={className}
      initial={{ 
        opacity: 0, 
        ...directions[direction] 
      }}
      whileInView={viewTrigger ? { 
        opacity: 1, 
        x: 0, 
        y: 0 
      } : undefined}
      animate={!viewTrigger ? { 
        opacity: 1, 
        x: 0, 
        y: 0 
      } : undefined}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98] // Custom luxury ease
      }}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
"use client";

import { motion } from 'framer-motion';

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  delay?: number;
}

const RevealImage = ({ 
  src, 
  alt, 
  className = "", 
  aspectRatio = "aspect-video",
  delay = 0 
}: RevealImageProps) => {
  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      <motion.div
        initial={{ scale: 1.2, filter: 'blur(10px)' }}
        whileInView={{ scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{
          duration: 1.5,
          delay: delay,
          ease: [0.21, 0.47, 0.32, 0.98]
        }}
        className="w-full h-full"
      >
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover"
        />
      </motion.div>
      
      {/* Elegant overlay wipe effect */}
      <motion.div
        initial={{ x: '0%' }}
        whileInView={{ x: '100%' }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          delay: delay,
          ease: [0.77, 0, 0.175, 1]
        }}
        className="absolute inset-0 bg-stone-100 z-10"
      />
    </div>
  );
};

export default RevealImage;
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Starfield() {
  const [mounted, setMounted] = useState(false);
  const [stars, setStars] = useState<{ id: number; top: string; left: string; duration: number; delay: number }[]>([]);

  useEffect(() => {
    setMounted(true);
    // Generate random stars
    const newStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: 1.5 + Math.random() * 3,
      delay: Math.random() * 8,
    }));
    setStars(newStars);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.8, 0],
            scale: [0, 1.2, 0],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
          className="absolute w-1 h-1 bg-primary/30 rounded-full blur-[0.5px]"
          style={{ top: star.top, left: star.left }}
        />
      ))}
      
      {/* Shooting Stars */}
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={`meteor-${i}`}
          initial={{ x: "-100%", y: "-100%", opacity: 0 }}
          animate={{ 
            x: "200%", 
            y: "200%",
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: 1 + Math.random(),
            repeat: Infinity,
            delay: i * 3,
            ease: "linear",
          }}
          className="absolute top-0 left-0 w-[200px] h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent rotate-45"
          style={{ top: `${i * 15}%`, left: `${Math.random() * 20}%` }}
        />
      ))}
    </div>
  );
}

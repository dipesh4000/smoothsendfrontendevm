"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { containerVariants } from "@/lib/animations";
import { Starfield } from "@/components/ui/starfield";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className = "" }: PageLayoutProps) {
  return (
    <motion.div
      className={`relative min-h-screen overflow-hidden ${className}`}
      initial="initial"
      animate="animate"
      variants={containerVariants}
    >
      {/* Global Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Antigravity Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[120px] mix-blend-screen animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-secondary/20 blur-[150px] mix-blend-screen animate-blob animation-delay-2000"></div>
        <div className="absolute top-[30%] left-[40%] w-[30vw] h-[30vw] rounded-full bg-primary/5 blur-[100px] mix-blend-screen animate-blob animation-delay-4000"></div>
        
        {/* Antigravity Stars & Meteors */}
        <Starfield />
        
        {/* Overlays */}
        <div className="absolute inset-0 grid-pattern opacity-30"></div>
        <div className="perspective-grid">
          <div className="perspective-grid-inner"></div>
        </div>
        <div className="absolute inset-0 noise-overlay"></div>
        <div className="scanline"></div>
      </div>

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { containerVariants } from "@/lib/animations";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className = "" }: PageLayoutProps) {
  return (
    <motion.div
      className={`min-h-screen ${className}`}
      initial="initial"
      animate="animate"
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
}
